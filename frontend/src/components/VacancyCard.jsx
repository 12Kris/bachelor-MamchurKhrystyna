import { MapPin, Heart, Clock, Briefcase } from 'lucide-react';
import {
  getTypeBadge,
  formatPostedDate,
  formatSalary,
  isMeaningfulLocation,
} from '../utils/jobUtils';
import Card from './Card';
import Badge from './Badge';
import CompanyAvatar from './CompanyAvatar';

function VacancyCard({
  job,
  onOpen,
  onToggleSave,
  isSaved,
  matchBadge,
  saveLabel = 'Save job',
}) {
  const salary = formatSalary(job.salary);
  const posted = formatPostedDate(job.postedAt || job.updated);

  return (
    <Card
      onClick={onOpen}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen?.(); }
      }}
      className="p-5 sm:p-6 hover:shadow-md hover:border-rose-200 active:scale-[0.99] active:shadow-sm transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <CompanyAvatar
            company={job.company}
            avatar={job.companyAvatar}
            className="w-12 h-12 rounded-xl text-base"
          />
          <div className="min-w-0">
            <h2 className="font-bold text-slate-800 text-base sm:text-[17px] leading-tight truncate">
              {job.title}
            </h2>
            <p className="text-slate-500 text-sm truncate">{job.company}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 flex-wrap justify-end">
          {job.workMode && (
            <Badge variant="plain" className={`text-[11px] font-semibold px-2.5 py-1 ${getTypeBadge(job.workMode)}`}>
              {job.workMode}
            </Badge>
          )}
          {job.employmentType && job.employmentType !== job.workMode && (
            <Badge variant="plain" className={`text-[11px] font-semibold px-2.5 py-1 ${getTypeBadge(job.employmentType)}`}>
              {job.employmentType}
            </Badge>
          )}
          {matchBadge && (
            <Badge variant="plain" className={`text-xs font-semibold px-3 py-1 ${matchBadge.cls}`}>
              {matchBadge.label}
            </Badge>
          )}
          {onToggleSave && (
            <button
              onClick={(e) => { e.stopPropagation(); onToggleSave(); }}
              aria-label={isSaved ? 'Unsave job' : saveLabel}
              className="p-2.5 rounded-xl hover:bg-rose-50 transition-colors"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${isSaved ? 'text-rose-500 fill-rose-500' : 'text-slate-300'}`}
              />
            </button>
          )}
        </div>
      </div>

      {salary && (
        <Badge variant="rose" className="mt-4 px-2.5 py-1 text-[11px] font-semibold">
          {salary}
        </Badge>
      )}

      <div className="mt-4 pt-3 border-t border-rose-50 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
        {isMeaningfulLocation(job.location) && job.workMode !== 'Remote' && (
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            {job.location}
          </span>
        )}
        {posted && (
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {posted}
          </span>
        )}
        {job.source && (
          <span className="inline-flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5" />
            {job.source}
          </span>
        )}
      </div>
    </Card>
  );
}

export default VacancyCard;
