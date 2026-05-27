const SURFACES = {
  light: 'from-rose-100 to-orange-100',
  bold: 'from-rose-400 to-orange-400',
};

function IconTile({ variant = 'light', className = '', children }) {
  return (
    <div className={`bg-gradient-to-br ${SURFACES[variant]} flex items-center justify-center shrink-0 ${className}`}>
      {children}
    </div>
  );
}

export default IconTile;
