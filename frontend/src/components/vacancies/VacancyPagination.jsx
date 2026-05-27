import { ChevronLeft, ChevronRight } from 'lucide-react';

function VacancyPagination({ page, totalPages, onPageChange }) {
  return (
    <div className="mt-8 flex items-center justify-center gap-1.5">
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
        aria-label="Previous page"
        className="w-9 h-9 flex items-center justify-center rounded-xl border border-rose-100 bg-white text-slate-600 hover:border-rose-300 hover:text-slate-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-rose-100"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
        const isActive = p === page;
        return (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={`min-w-9 h-9 px-3 flex items-center justify-center rounded-xl text-sm font-semibold transition-all ${
              isActive
                ? 'bg-gradient-to-r from-rose-500 to-orange-400 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-rose-100 hover:border-rose-300 hover:text-slate-800'
            }`}
          >
            {p}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        aria-label="Next page"
        className="w-9 h-9 flex items-center justify-center rounded-xl border border-rose-100 bg-white text-slate-600 hover:border-rose-300 hover:text-slate-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-rose-100"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

export default VacancyPagination;
