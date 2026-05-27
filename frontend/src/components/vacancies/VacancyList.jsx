import VacancyCard from '../VacancyCard';
import { VacancyListSkeleton } from '../Skeleton';
import EmptyState from '../EmptyState';

function VacancyList({ isLoading, isEmpty, jobs, onOpen, onToggleSave, isSaved }) {
  if (isLoading) {
    return <VacancyListSkeleton count={5} />;
  }

  if (isEmpty) {
    return <EmptyState text="No vacancies found. Try a different search or adjust filters." />;
  }

  return (
    <div className="flex flex-col gap-4">
      {jobs.map((job) => (
        <VacancyCard
          key={job.id}
          job={job}
          onOpen={() => onOpen(job)}
          onToggleSave={() => onToggleSave(job)}
          isSaved={isSaved(job.id)}
        />
      ))}
    </div>
  );
}

export default VacancyList;
