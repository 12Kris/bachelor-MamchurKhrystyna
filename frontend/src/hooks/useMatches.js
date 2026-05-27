import { useState, useEffect } from 'react';
import { API_URL } from '../config/api';
import { setResume, RESUME_EVENT } from './useResume';

const MATCH_API = `${API_URL}/api/resume/match`;
const UPLOAD_API = `${API_URL}/api/resume/upload`;

const REFRESH_INTERVAL_MS = 5 * 60 * 1000;
const STALE_AFTER_MS = 5 * 60 * 1000;

let state = {
  matches: null,
  skillGaps: null,
  profile: null,
  loading: false,
  refreshing: false,
  error: null,
  lastUpdated: 0,
};

const subscribers = new Set();
let inflight = null;

function setState(patch) {
  state = { ...state, ...patch };
  subscribers.forEach((cb) => cb(state));
}

async function fetchMatches({ silent = false } = {}) {
  const token = localStorage.getItem('token');
  if (!token) return null;
  if (inflight) return inflight;

  if (silent && state.matches !== null) {
    setState({ refreshing: true, error: null });
  } else {
    setState({ loading: true, error: null });
  }

  inflight = (async () => {
    try {
      const res = await fetch(MATCH_API, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || 'Failed to load matches');
      }
      const data = await res.json();
      setState({
        matches: data.matches || [],
        skillGaps: data.skillGaps || [],
        profile: data.profile || null,
        loading: false,
        refreshing: false,
        error: null,
        lastUpdated: Date.now(),
      });
      return data;
    } catch (err) {
      setState({ loading: false, refreshing: false, error: err.message });
      return null;
    } finally {
      inflight = null;
    }
  })();

  return inflight;
}

export async function uploadAndMatch(file) {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('Not authenticated');

  setState({ loading: true, error: null });
  try {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(UPLOAD_API, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.message || 'Upload failed');
    }
    const data = await res.json();

    setState({
      matches: data.matches || [],
      skillGaps: data.skillGaps || [],
      profile: data.profile || null,
      loading: false,
      refreshing: false,
      error: null,
      lastUpdated: Date.now(),
    });
    if (data.resume) setResume(data.resume);
    return data;
  } catch (err) {
    setState({ loading: false, error: err.message });
    throw err;
  }
}

export function clearMatches() {
  setState({
    matches: null,
    skillGaps: null,
    profile: null,
    loading: false,
    refreshing: false,
    error: null,
    lastUpdated: 0,
  });
}

window.addEventListener(RESUME_EVENT, (e) => {
  const action = e.detail?.action;
  if (action === 'deleted') {
    clearMatches();
    return;
  }
  const fresh = Date.now() - state.lastUpdated < 5_000;
  if (!fresh) fetchMatches();
});

window.addEventListener('auth-change', () => {
  clearMatches();
});

export function useMatches({ hasResume }) {
  const [local, setLocal] = useState(state);

  useEffect(() => {
    const cb = (s) => setLocal(s);
    subscribers.add(cb);
    return () => { subscribers.delete(cb); };
  }, []);

  useEffect(() => {
    if (!hasResume) return;
    const stale = Date.now() - state.lastUpdated > STALE_AFTER_MS;
    if (state.matches === null || stale) fetchMatches();
  }, [hasResume]);

  useEffect(() => {
    if (!hasResume) return;
    const id = setInterval(() => {
      fetchMatches({ silent: true });
    }, REFRESH_INTERVAL_MS);
    return () => clearInterval(id);
  }, [hasResume]);

  return {
    matches: local.matches,
    skillGaps: local.skillGaps,
    profile: local.profile,
    loading: local.loading,
    refreshing: local.refreshing,
    error: local.error,
    lastUpdated: local.lastUpdated,
    refetch: () => fetchMatches(),
    uploadAndMatch,
    clearMatches,
  };
}
