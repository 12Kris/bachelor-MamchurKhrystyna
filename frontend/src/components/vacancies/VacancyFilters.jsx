import { SlidersHorizontal, X } from 'lucide-react';
import FilterChip from './FilterChip';
import { SPHERES } from './constants';

function VacancyFilters({
  showFilters,
  hasActiveFilters,
  onClear,
  availableTypes,
  isLoading,
  selectedTypes,
  onToggleType,
  selectedSpheres,
  onToggleSphere,
}) {
  return (
    <aside className={`shrink-0 w-60 ${showFilters ? 'block' : 'hidden'} lg:block`}>
      <div className="bg-white border border-rose-100 rounded-3xl p-5 sticky top-24">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-rose-500" />
            <span className="font-bold text-slate-800 text-sm">Filters</span>
          </div>
          {hasActiveFilters && (
            <button
              onClick={onClear}
              className="text-xs text-rose-500 hover:text-rose-600 font-semibold flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              Clear
            </button>
          )}
        </div>

        <div className="mb-6">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Work type</p>
          <div className="flex flex-wrap gap-1.5">
            {availableTypes.length === 0 && isLoading ? (
              <p className="text-xs text-slate-400">Loading…</p>
            ) : (
              availableTypes.map((type) => (
                <FilterChip
                  key={type}
                  label={type}
                  isActive={selectedTypes.includes(type)}
                  onClick={() => onToggleType(type)}
                />
              ))
            )}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Sphere</p>
          <div className="flex flex-wrap gap-1.5">
            {SPHERES.map((sphere) => (
              <FilterChip
                key={sphere}
                label={sphere}
                isActive={selectedSpheres.includes(sphere)}
                onClick={() => onToggleSphere(sphere)}
              />
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default VacancyFilters;
