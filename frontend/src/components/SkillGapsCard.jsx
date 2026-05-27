import { useState } from 'react';
import { TrendingUp, ChevronDown, ExternalLink, BookOpen } from 'lucide-react';
import Card from './Card';
import IconTile from './IconTile';
import Badge from './Badge';

const TYPE_LABELS = {
  docs: 'Docs',
  tutorial: 'Tutorial',
  course: 'Course',
  book: 'Book',
  practice: 'Practice',
  video: 'Video',
  cert: 'Certification',
  search: 'Search',
};

function SkillRow({ gap }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-rose-100 rounded-2xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 hover:bg-rose-50/40 transition-colors text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          <IconTile className="w-9 h-9 rounded-xl">
            <BookOpen className="w-4 h-4 text-rose-500" />
          </IconTile>
          <div className="min-w-0">
            <p className="font-semibold text-slate-800 truncate">{gap.skill}</p>
            {gap.role && (
              <p className="text-xs text-slate-500 truncate">
                Core skill for {gap.role}
              </p>
            )}
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 transition-transform shrink-0 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="px-4 pb-4 pt-1 border-t border-rose-100 bg-rose-50/30">
          {gap.description && (
            <p className="text-sm text-slate-600 leading-relaxed mb-3">{gap.description}</p>
          )}
          {gap.resources?.length > 0 && (
            <div className="space-y-1.5">
              {gap.resources.map((r) => (
                <a
                  key={r.url}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-rose-600 hover:text-rose-700"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{r.title}</span>
                  {r.type && (
                    <Badge variant="neutral" className="text-[10px] uppercase tracking-wide px-1.5 py-0.5 shrink-0">
                      {TYPE_LABELS[r.type] || r.type}
                    </Badge>
                  )}
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function SkillGapsCard({ skillGaps }) {
  if (!skillGaps || skillGaps.length === 0) return null;

  return (
    <Card className="p-5 sm:p-6 mb-4 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <IconTile variant="bold" className="w-10 h-10 rounded-2xl">
          <TrendingUp className="w-5 h-5 text-white" />
        </IconTile>
        <div className="min-w-0">
          <h2 className="font-extrabold text-slate-800 text-lg leading-tight">
            Skills to develop
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Core skills for your role that your CV doesn't mention yet
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {skillGaps.map((gap) => (
          <SkillRow key={gap.skill} gap={gap} />
        ))}
      </div>
    </Card>
  );
}

export default SkillGapsCard;
