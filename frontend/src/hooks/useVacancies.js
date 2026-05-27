import { useState, useEffect } from 'react';
import { fetchVacancies } from '../services/vacanciesApi';

const _cache = new Map();

function useVacancies(keywords, location = '', options = {}) {
  const cacheKey = JSON.stringify({ keywords, location, ...options });

  const [vacancies, setVacancies] = useState(() => _cache.get(cacheKey) || []);
  const [isLoading, setIsLoading] = useState(!_cache.has(cacheKey));
  const [error, setError] = useState(null);
  const [request, setRequest] = useState({ key: cacheKey, keywords, location, options });

  if (request.key !== cacheKey) {
    setRequest({ key: cacheKey, keywords, location, options });
    setVacancies(_cache.get(cacheKey) || []);
    setIsLoading(!_cache.has(cacheKey));
    setError(null);
  }

  useEffect(() => {
    if (_cache.has(request.key)) return undefined;

    let cancelled = false;

    fetchVacancies(request.keywords, request.location, request.options)
      .then((data) => {
        if (cancelled) return;
        _cache.set(request.key, data);
        setVacancies(data);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Failed to load vacancies:', err);
        setError('Failed to load vacancies. Please try again.');
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => { cancelled = true; };
  }, [request]);

  return { vacancies, isLoading, error };
}

export default useVacancies;
