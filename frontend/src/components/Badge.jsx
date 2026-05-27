const VARIANTS = {
  rose: 'bg-rose-50 border-rose-200 text-rose-600',
  slate: 'bg-slate-50 border-slate-200 text-slate-700',
  neutral: 'bg-white border-slate-200 text-slate-400',
  plain: '',
};

function Badge({ variant = 'rose', className = '', children, ...props }) {
  const base = 'inline-flex items-center rounded-full border';
  return (
    <span className={`${base} ${VARIANTS[variant]} ${className}`} {...props}>
      {children}
    </span>
  );
}

export default Badge;
