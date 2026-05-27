function IconButton({ className = '', children, ...props }) {
  const base = 'p-2 rounded-xl hover:bg-rose-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
  return (
    <button className={`${base} ${className}`} {...props}>
      {children}
    </button>
  );
}

export default IconButton;
