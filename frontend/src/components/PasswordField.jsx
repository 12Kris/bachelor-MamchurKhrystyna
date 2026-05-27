import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

function PasswordField({ label, id, error, ...props }) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          className={`w-full px-4 py-3 pr-11 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-colors ${
            error
              ? 'border-red-300 focus:border-red-400 bg-red-50/50'
              : 'border-slate-200 focus:border-rose-400 bg-white'
          }`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export default PasswordField;
