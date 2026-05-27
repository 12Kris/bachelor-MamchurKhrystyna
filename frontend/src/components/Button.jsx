const VARIANTS = {
  primary: 'bg-gradient-to-r from-rose-500 to-orange-400 hover:opacity-90 disabled:opacity-60 text-white transition-opacity',
  secondary: 'bg-white border border-rose-200 hover:bg-rose-50 hover:border-rose-400 transition-colors disabled:opacity-60',
  ghost: 'hover:bg-rose-50 transition-colors disabled:opacity-60',
};

function LoadingDots() {
  return (
    <span className="flex items-center justify-center gap-1.5">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-white"
          style={{ animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }}
        />
      ))}
    </span>
  );
}

function Button({ as, variant = 'primary', loading = false, disabled, className = '', children, ...props }) {
  const Comp = as || 'button';
  const base = 'inline-flex items-center justify-center gap-2 font-semibold';
  return (
    <Comp
      className={`${base} ${VARIANTS[variant]} ${className}`}
      disabled={disabled || loading || undefined}
      {...props}
    >
      {loading ? <LoadingDots /> : children}
    </Comp>
  );
}

export default Button;
