function FilterChip({ label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all ${
        isActive
          ? 'bg-gradient-to-r from-rose-500 to-orange-400 text-white border-transparent shadow-sm'
          : 'bg-white text-slate-600 border-rose-100 hover:border-rose-300 hover:text-slate-800'
      }`}
    >
      {label}
    </button>
  );
}

export default FilterChip;
