function InputField({ label, id, error, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1.5">
        {label}
      </label>
      <input
        id={id}
        className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-colors ${
          error
            ? 'border-red-300 focus:border-red-400 bg-red-50/50'
            : 'border-slate-200 focus:border-rose-400 bg-white'
        }`}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export default InputField;
