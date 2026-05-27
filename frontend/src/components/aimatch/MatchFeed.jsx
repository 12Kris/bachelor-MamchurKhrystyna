import { AlertCircle, Sparkles, RefreshCw } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import EmptyState from '../EmptyState';
import VacancyCard from '../VacancyCard';
import SkillGapsCard from '../SkillGapsCard';
import { MatchListSkeleton } from '../Skeleton';
import { getMatchBadge } from '../../utils/jobUtils';

function MatchFeed({
  resume,
  matches,
  skillGaps,
  matchesLoading,
  refreshing,
  error,
  loadingStep,
  onRefetch,
  onOpen,
  onToggleSave,
  isSaved,
}) {
  return (
    <>
      <SectionHeader
        icon={Sparkles}
        title="Your matches"
        subtitle={resume?.originalName ? `Based on ${resume.originalName}` : 'Personalised vacancies, sorted by relevance'}
        className="mb-6"
        action={
          <button
            onClick={onRefetch}
            disabled={refreshing || matchesLoading}
            title="Refresh matches"
            className="text-xs text-rose-500 hover:text-rose-600 font-semibold flex items-center gap-1.5 shrink-0 disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            {refreshing ? 'Refreshing' : 'Refresh'}
          </button>
        }
      />

      {error && (
        <div className="bg-white border border-red-100 rounded-3xl p-6 mb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5 text-red-400" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-slate-800 mb-1">Couldn't load matches</p>
              <p className="text-sm text-slate-500 mb-3">{error}</p>
              <button
                onClick={onRefetch}
                className="bg-gradient-to-r from-rose-500 to-orange-400 hover:opacity-90 text-white font-semibold px-5 py-2 rounded-xl text-sm transition-opacity"
              >
                Try again
              </button>
            </div>
          </div>
        </div>
      )}

      {matchesLoading && (
        <div className="bg-white border border-rose-100 rounded-3xl p-5 sm:p-6 mb-4">
          <p key={loadingStep} className="text-slate-800 font-semibold text-base mb-1">
            {loadingStep}
          </p>
          <p className="text-slate-400 text-sm mb-5">This may take a few seconds</p>
          <MatchListSkeleton count={3} />
        </div>
      )}

      {!matchesLoading && !error && matches !== null && matches.length === 0 && (
        <EmptyState
          title="No matches just yet"
          text="We'll keep checking — new vacancies are pulled in regularly."
        />
      )}

      {!matchesLoading && skillGaps && skillGaps.length > 0 && (
        <SkillGapsCard skillGaps={skillGaps} />
      )}

      {!matchesLoading && matches && matches.length > 0 && (
        <div className="flex flex-col gap-4">
          {matches.map((job) => (
            <VacancyCard
              key={job.id}
              job={job}
              onOpen={() => onOpen(job)}
              onToggleSave={() => onToggleSave(job)}
              isSaved={isSaved(job.id)}
              matchBadge={getMatchBadge(job.score)}
              matchReason={job.matchReason}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default MatchFeed;
