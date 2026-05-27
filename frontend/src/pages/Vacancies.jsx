import { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Sparkles } from 'lucide-react';
import useVacancies from '../hooks/useVacancies';
import useVacancyFilters from '../hooks/useVacancyFilters';
import { useSavedJobs } from '../hooks/useSavedJobs';
import { useAuth } from '../hooks/useAuth';
import LoginModal from '../components/LoginModal';
import SectionHeader from '../components/SectionHeader';
import Badge from '../components/Badge';
import GradientPage from '../components/GradientPage';
import VacancyFilters from '../components/vacancies/VacancyFilters';
import VacancySearchBar from '../components/vacancies/VacancySearchBar';
import VacancyList from '../components/vacancies/VacancyList';
import VacancyPagination from '../components/vacancies/VacancyPagination';
import { WORK_TYPES, PAGE_SIZE } from '../components/vacancies/constants';
import {
  FilterSidebarSkeleton,
  SearchBarSkeleton,
  PageHeaderSkeleton,
  VacancyListSkeleton,
} from '../components/Skeleton';

function Vacancies() {
  const {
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
  } = useVacancyFilters();

  const [showFilters, setShowFilters] = useState(false);

  const { vacancies, isLoading } = useVacancies(apiQuery, '', { searchMode: 2 });
  const { toggleSave, isSaved } = useSavedJobs();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const pendingSaveRef = useRef(null);
  const [promptLogin, setPromptLogin] = useState(false);

  function handleToggleSave(job) {
    if (!isLoggedIn) {
      pendingSaveRef.current = job;
      setPromptLogin(true);
      return;
    }
    toggleSave(job);
  }

  function dismissLogin() {
    pendingSaveRef.current = null;
    setPromptLogin(false);
  }

  useEffect(() => {
    if (isLoggedIn && pendingSaveRef.current) {
      toggleSave(pendingSaveRef.current);
      pendingSaveRef.current = null;
    }
  }, [isLoggedIn, toggleSave]);

  function jobMatchesType(job, t) {
    return job.type === t || job.workMode === t || job.employmentType === t;
  }

  const availableTypes = useMemo(
    () => WORK_TYPES.filter((t) => vacancies.some((job) => jobMatchesType(job, t))),
    [vacancies],
  );

  const filteredVacancies = useMemo(() => {
    if (selectedTypes.length === 0) return vacancies;
    return vacancies.filter((job) => selectedTypes.some((t) => jobMatchesType(job, t)));
  }, [vacancies, selectedTypes]);

  const totalPages = Math.max(1, Math.ceil(filteredVacancies.length / PAGE_SIZE));

  if (page > totalPages) setPage(totalPages);

  const pageVacancies = useMemo(
    () => filteredVacancies.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredVacancies, page],
  );

  function goToPage(p) {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (isLoading && vacancies.length === 0) {
    return (
      <GradientPage className="px-4 py-20">
        <div className="max-w-5xl mx-auto">
          <PageHeaderSkeleton />
          <div className="flex gap-6 items-start">
            <FilterSidebarSkeleton />
            <div className="flex-1 min-w-0">
              <SearchBarSkeleton />
              <VacancyListSkeleton count={5} />
            </div>
          </div>
        </div>
      </GradientPage>
    );
  }

  return (
    <GradientPage className="px-4 py-20">
      {promptLogin && !isLoggedIn && (
        <LoginModal
          onSuccess={() => {}}
          onClose={dismissLogin}
        />
      )}
      <div className="max-w-5xl mx-auto">

        <div className="mb-8 flex items-end justify-between gap-4 flex-wrap">
          <SectionHeader icon={Briefcase} title="Find your next role" />
          {hasActiveFilters && (
            <Badge variant="rose" className="gap-1.5 px-3 py-1.5 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              {filterCount} active filter{filterCount === 1 ? '' : 's'}
            </Badge>
          )}
        </div>

        <div className="flex gap-6 items-start">

          <VacancyFilters
            showFilters={showFilters}
            hasActiveFilters={hasActiveFilters}
            onClear={clearFilters}
            availableTypes={availableTypes}
            isLoading={isLoading}
            selectedTypes={selectedTypes}
            onToggleType={toggleType}
            selectedSpheres={selectedSpheres}
            onToggleSphere={toggleSphere}
          />

          <div className="flex-1 min-w-0">

            <VacancySearchBar
              search={search}
              onSearchChange={setSearch}
              onSubmit={handleSearch}
              onToggleFilters={() => setShowFilters((v) => !v)}
              showFilters={showFilters}
              hasActiveFilters={hasActiveFilters}
              filterCount={filterCount}
            />

            <VacancyList
              isLoading={isLoading}
              isEmpty={filteredVacancies.length === 0}
              jobs={pageVacancies}
              onOpen={(job) => navigate(`/vacancies/${job.id}`, { state: { job } })}
              onToggleSave={handleToggleSave}
              isSaved={isSaved}
            />

            {!isLoading && totalPages > 1 && (
              <VacancyPagination
                page={page}
                totalPages={totalPages}
                onPageChange={goToPage}
              />
            )}

          </div>
        </div>

      </div>
    </GradientPage>
  );
}

export default Vacancies;
