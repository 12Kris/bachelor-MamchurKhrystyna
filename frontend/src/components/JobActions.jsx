import { Heart } from 'lucide-react';
import Button from './Button';

function JobActions({ url, onToggleSave, isSaved, compact = false, className = '' }) {
  return (
    <div className={`flex ${compact ? 'gap-2' : 'gap-3'} ${className}`}>
      {url ? (
        <Button
          onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}
          className="flex-1 py-3 rounded-xl"
        >
          Apply Now
        </Button>
      ) : (
        <button disabled className="flex-1 font-semibold py-3 rounded-xl bg-slate-100 text-slate-400 cursor-not-allowed">
          Apply Now
        </button>
      )}
      <Button
        variant="secondary"
        onClick={onToggleSave}
        aria-label={isSaved ? 'Unsave job' : 'Save job'}
        className={compact ? 'px-4 py-3 rounded-xl' : 'px-5 py-3 rounded-xl text-sm text-slate-700'}
      >
        <Heart className={`w-5 h-5 transition-colors ${isSaved ? 'text-rose-500 fill-rose-500' : 'text-slate-400'}`} />
        {!compact && (isSaved ? 'Saved' : 'Save')}
      </Button>
    </div>
  );
}

export default JobActions;
