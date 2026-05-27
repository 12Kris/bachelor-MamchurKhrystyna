import { useState, useEffect } from 'react';
import { API_URL } from '../config/api';

const API = `${API_URL}/api/resume`;
export const RESUME_EVENT = 'resume-change';

let state = {
  resume: null,
  loading: false,
  loaded: false,
  uploading: false,
};

const subscribers = new Set();
let loadPromise = null;

function setState(patch) {
  state = { ...state, ...patch };
  subscribers.forEach((cb) => cb(state));
}

function dispatchResumeChange(action, resume) {
  window.dispatchEvent(new CustomEvent(RESUME_EVENT, { detail: { action, resume } }));
}

async function loadResume() {
  const token = localStorage.getItem('token');
  if (!token) {
    setState({ resume: null, loading: false, loaded: true });
    return null;
  }
  setState({ loading: true });
  try {
    const res = await fetch(API, { headers: { Authorization: `Bearer ${token}` } });
    const data = res.ok ? await res.json() : null;
    setState({ resume: data, loading: false, loaded: true });
    return data;
  } catch {
    setState({ resume: null, loading: false, loaded: true });
    return null;
  }
}

function ensureLoaded() {
  if (state.loaded || loadPromise) return loadPromise;
  loadPromise = loadResume().finally(() => { loadPromise = null; });
  return loadPromise;
}

export function setResume(resume) {
  setState({ resume, loaded: true });
  dispatchResumeChange('updated', resume);
}

export async function uploadResume(file) {
  const token = localStorage.getItem('token');
  setState({ uploading: true });
  try {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${API}/save`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.message || 'Upload failed');
    }
    const data = await res.json();
    setState({ resume: data, uploading: false, loaded: true });
    dispatchResumeChange('updated', data);
    return data;
  } catch (err) {
    setState({ uploading: false });
    throw err;
  }
}

export async function deleteResume() {
  const token = localStorage.getItem('token');
  await fetch(API, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  setState({ resume: null });
  dispatchResumeChange('deleted', null);
}

export function refetchResume() {
  return loadResume();
}

window.addEventListener('auth-change', () => {
  state = { resume: null, loading: false, loaded: false, uploading: false };
  subscribers.forEach((cb) => cb(state));
  loadPromise = null;
  ensureLoaded();
});

export function useResume() {
  const [local, setLocal] = useState(state);

  useEffect(() => {
    ensureLoaded();
    const cb = (s) => setLocal(s);
    subscribers.add(cb);
    return () => { subscribers.delete(cb); };
  }, []);

  return {
    resume: local.resume,
    loading: local.loading,
    uploading: local.uploading,
    loaded: local.loaded,
    uploadResume,
    deleteResume,
    refetch: refetchResume,
  };
}
