import { useState, useEffect } from 'react';
import { fetchVacancyById } from '../services/vacanciesApi';

function useVacancyDetail(id, initialJob = null) {
  const matchesId = initialJob && String(initialJob.id) === String(id);
  const [vacancy, setVacancy] = useState(matchesId ? initialJob : null);
  const [isLoading, setIsLoading] = useState(!matchesId);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function loadVacancy() {
      try {
        const data = await fetchVacancyById(id);
        if (cancelled) return;
        setVacancy(data);
      } catch (err) {
        if (cancelled) return;
        console.error('Failed to load vacancy:', err);
        if (!matchesId) setError('Failed to load vacancy. Please try again.');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadVacancy();
    return () => { cancelled = true; };
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  return { vacancy, isLoading, error };
}

export default useVacancyDetail;
