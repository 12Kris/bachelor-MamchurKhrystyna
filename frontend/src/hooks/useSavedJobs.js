import { useState, useEffect, useCallback, useRef } from 'react';
import { API_URL } from '../config/api';
import { useAuth, clearAuth } from './useAuth';

const API = `${API_URL}/api/saved-jobs`;
const SAVED_JOBS_EVENT = 'saved-jobs-change';

export function useSavedJobs() {
  const { token } = useAuth();
  const [savedIds, setSavedIds] = useState([]);
  const [renderedToken, setRenderedToken] = useState(token);

  const versionRef = useRef(0);

  const applyIds = useCallback((ids) => {
    setSavedIds((ids || []).map(String));
  }, []);

  if (renderedToken !== token) {
    setRenderedToken(token);
    if (!token) setSavedIds([]);
  }

  useEffect(() => {
    if (!token) return undefined;

    let cancelled = false;
    const fetchVersion = versionRef.current;

    fetch(API, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (r) => {
        if (r.status === 401) { clearAuth(); return { savedJobs: [] }; }
        return r.ok ? r.json() : { savedJobs: [] };
      })
      .then((data) => {
        if (cancelled) return;
        if (versionRef.current !== fetchVersion) return;
        applyIds(data.savedJobs);
      })
      .catch((err) => console.error('Failed to load saved jobs:', err));

    function onChange(e) {
      versionRef.current += 1;
      applyIds(e.detail);
    }
    window.addEventListener(SAVED_JOBS_EVENT, onChange);

    return () => {
      cancelled = true;
      window.removeEventListener(SAVED_JOBS_EVENT, onChange);
    };
  }, [token, applyIds]);

  async function toggleSave(jobOrId) {
    if (!token) return;

    const isObject = jobOrId && typeof jobOrId === 'object';
    const jobId = String(isObject ? jobOrId.id : jobOrId);
    const previous = savedIds;
    const currentlySaved = previous.includes(jobId);

    const optimistic = currentlySaved
      ? previous.filter((x) => x !== jobId)
      : [...previous, jobId];

    versionRef.current += 1;
    applyIds(optimistic);
    window.dispatchEvent(new CustomEvent(SAVED_JOBS_EVENT, { detail: optimistic }));

    try {
      const response = currentlySaved
        ? await fetch(`${API}/${jobId}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` },
          })
        : await fetch(API, {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ jobId, job: isObject ? jobOrId : null }),
          });

      if (response.status === 401) {
        clearAuth();
        versionRef.current += 1;
        applyIds([]);
        window.dispatchEvent(new CustomEvent(SAVED_JOBS_EVENT, { detail: [] }));
        return;
      }

      if (!response.ok) throw new Error(`Save failed: ${response.status}`);

      const data = await response.json();
      const next = (data.savedJobs || []).map(String);
      versionRef.current += 1;
      applyIds(next);
      window.dispatchEvent(new CustomEvent(SAVED_JOBS_EVENT, { detail: next }));
    } catch (error) {
      console.error('Failed to toggle saved job:', error);
      versionRef.current += 1;
      applyIds(previous);
      window.dispatchEvent(new CustomEvent(SAVED_JOBS_EVENT, { detail: previous }));
    }
  }

  function isSaved(id) {
    return savedIds.includes(String(id));
  }

  return { savedIds, toggleSave, isSaved };
}
