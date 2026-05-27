import { Search, SlidersHorizontal } from 'lucide-react';

function VacancySearchBar({
  search,
  onSearchChange,
  onSubmit,
  onToggleFilters,
  showFilters,
  hasActiveFilters,
  filterCount,
}) {
  return (
    <form onSubmit={onSubmit} className="flex gap-2 mb-6">
      <button
        type="button"
        onClick={onToggleFilters}
        className={`lg:hidden px-4 py-3 rounded-2xl border text-sm font-semibold flex items-center gap-2 transition-colors ${
          showFilters || hasActiveFilters
            ? 'bg-gradient-to-r from-rose-500 to-orange-400 text-white border-transparent'
            : 'bg-white text-slate-600 border-rose-100 hover:border-rose-300'
        }`}
      >
        <SlidersHorizontal className="w-4 h-4" />
        {hasActiveFilters ? `${filterCount}` : ''}
      </button>

      <div className="relative flex-1">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search by job title…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-white border border-rose-100 rounded-2xl text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-rose-400 transition-colors"
        />
      </div>
      <button
        type="submit"
        className="px-5 py-3 bg-gradient-to-r from-rose-500 to-orange-400 text-white text-sm font-semibold rounded-2xl hover:opacity-90 transition-opacity"
      >
        Search
      </button>
    </form>
  );
}

export default VacancySearchBar;
