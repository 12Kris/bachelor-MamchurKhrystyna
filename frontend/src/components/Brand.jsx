import { Sparkles } from 'lucide-react';

function Brand({ className = '', iconClassName = 'w-5 h-5' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 font-bold text-slate-900 ${className}`}>
      <Sparkles className={`${iconClassName} text-rose-500`} />
      My Career Path
    </span>
  );
}

export default Brand;
