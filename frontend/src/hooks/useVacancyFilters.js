import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SPHERE_API_KEYWORD, TYPE_API_KEYWORD } from '../components/vacancies/constants';

// Owns the search / filter / page state, keeps it in sync with the URL query
// string, and derives the Jooble `apiQuery`. Returns plain state + handlers so
// the page stays a thin composition layer over the vacancy data.
export default function useVacancyFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch  = searchParams.get('q')      ?? '';
  const initialTypes   = searchParams.getAll('type');
  const initialSpheres = searchParams.getAll('sphere');
  const initialPage    = Math.max(1, Number(searchParams.get('page')) || 1);

  const [search,          setSearch]          = useState(initialSearch);
  const [submittedSearch, setSubmittedSearch] = useState(initialSearch);
  const [selectedTypes,   setSelectedTypes]   = useState(initialTypes);
  const [selectedSpheres, setSelectedSpheres] = useState(initialSpheres);
  const [page,            setPage]            = useState(initialPage);

  useEffect(() => {
    const next = new URLSearchParams();
    if (submittedSearch) next.set('q', submittedSearch);
    selectedTypes.forEach((t) => next.append('type', t));
    selectedSpheres.forEach((s) => next.append('sphere', s));
    if (page > 1) next.set('page', String(page));
    setSearchParams(next, { replace: true });
  }, [submittedSearch, selectedTypes, selectedSpheres, page, setSearchParams]);

  const apiQuery = useMemo(() => {
    const parts = [];
    if (submittedSearch) parts.push(submittedSearch);
    selectedSpheres.forEach((s) => {
      const kw = SPHERE_API_KEYWORD[s];
      if (kw && !parts.join(' ').toLowerCase().includes(kw)) parts.push(kw);
    });
    selectedTypes.forEach((t) => {
      const kw = TYPE_API_KEYWORD[t];
      if (kw && !parts.join(' ').toLowerCase().includes(kw)) parts.push(kw);
    });
    return parts.join(' ') || 'developer';
  }, [submittedSearch, selectedSpheres, selectedTypes]);

  function handleSearch(e) {
    e.preventDefault();
    setSubmittedSearch(search.trim());
    setPage(1);
  }

  function toggleType(type) {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
    setPage(1);
  }

  function toggleSphere(sphere) {
    setSelectedSpheres((prev) =>
      prev.includes(sphere) ? prev.filter((s) => s !== sphere) : [...prev, sphere]
    );
    setPage(1);
  }

  function clearFilters() {
    setSelectedTypes([]);
    setSelectedSpheres([]);
    setPage(1);
  }

  const hasActiveFilters = selectedTypes.length > 0 || selectedSpheres.length > 0;
  const filterCount = selectedTypes.length + selectedSpheres.length;

  return {
    search,
    setSearch,
    selectedTypes,
    selectedSpheres,
    page,
    setPage,
    apiQuery,
    hasActiveFilters,
    filterCount,
    handleSearch,
    toggleType,
    toggleSphere,
    clearFilters,
  };
}
