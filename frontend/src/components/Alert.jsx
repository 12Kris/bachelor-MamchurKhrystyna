import { AlertCircle } from 'lucide-react';

function Alert({ children, className = '' }) {
  return (
    <div className={`flex items-center gap-2 text-xs text-red-500 bg-red-50 border border-red-100 rounded-xl px-3 py-2 ${className}`}>
      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
      {children}
    </div>
  );
}

export default Alert;
