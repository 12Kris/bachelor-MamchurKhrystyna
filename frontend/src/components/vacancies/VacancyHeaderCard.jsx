import { MapPin, Globe, Clock } from 'lucide-react';
import Card from '../Card';
import Badge from '../Badge';
import CompanyAvatar from '../CompanyAvatar';
import JobActions from '../JobActions';
import {
  getTypeBadge,
  formatPostedDate,
  formatSalary,
  isMeaningfulLocation,
} from '../../utils/jobUtils';

function MetaPill({ icon, children }) {
  if (!children) return null;
  const Icon = icon;
  return (
    <span className="inline-flex items-center gap-1.5 bg-rose-50/70 border border-rose-100 text-slate-700 px-3 py-1.5 rounded-full text-xs font-medium">
      <Icon className="w-3.5 h-3.5 text-rose-500" />
      {children}
    </span>
  );
}

function VacancyHeaderCard({ job, matchBadge, isSaved, onToggleSave }) {
  const salary = formatSalary(job.salary);
  const posted = formatPostedDate(job.postedAt || job.updated);

  return (
    <Card className="p-6 sm:p-8 mb-4">
      <div className="flex items-start gap-4">
        <CompanyAvatar
          company={job.company}
          avatar={job.companyAvatar}
          className="w-16 h-16 rounded-2xl text-xl"
        />
        <div className="min-w-0 flex-1">
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">{job.title}</h1>
          <p className="text-slate-500 text-base mt-0.5">{job.company}</p>
        </div>
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          {job.workMode && (
            <Badge variant="plain" className={`text-xs font-semibold px-3 py-1 ${getTypeBadge(job.workMode)}`}>
              {job.workMode}
            </Badge>
          )}
          {job.employmentType && job.employmentType !== job.workMode && (
            <Badge variant="plain" className={`text-xs font-semibold px-3 py-1 ${getTypeBadge(job.employmentType)}`}>
              {job.employmentType}
            </Badge>
          )}
          {matchBadge && (
            <Badge variant="plain" className={`text-xs font-semibold px-3 py-1 ${matchBadge.cls}`}>
              {matchBadge.label}
            </Badge>
          )}
        </div>
      </div>

      {salary && (
        <Badge variant="rose" className="mt-5 px-3 py-1 text-xs font-semibold">
          {salary}
        </Badge>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {isMeaningfulLocation(job.location) && job.workMode !== 'Remote' && (
          <MetaPill icon={MapPin}>{job.location}</MetaPill>
        )}
        {posted && <MetaPill icon={Clock}>{posted}</MetaPill>}
        {job.source && <MetaPill icon={Globe}>{job.source}</MetaPill>}
      </div>

      <JobActions
        className="mt-6 hidden sm:flex"
        url={job.url}
        onToggleSave={onToggleSave}
        isSaved={isSaved}
      />
    </Card>
  );
}

export default VacancyHeaderCard;
