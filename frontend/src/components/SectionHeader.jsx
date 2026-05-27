import IconTile from './IconTile';

function SectionHeader({ icon, title, subtitle, action, className = '' }) {
  const Icon = icon;
  const group = (
    <div className={`flex items-center gap-3 min-w-0 ${action ? '' : className}`}>
      <IconTile variant="bold" className="w-12 h-12 rounded-2xl shadow-sm">
        <Icon className="w-6 h-6 text-white" />
      </IconTile>
      <div className="min-w-0">
        <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">
          <span className="bg-gradient-to-r from-rose-500 to-orange-400 bg-clip-text text-transparent">{title}</span>
        </h1>
        {subtitle && <p className="text-slate-500 text-sm mt-0.5 truncate">{subtitle}</p>}
      </div>
    </div>
  );

  if (!action) return group;

  return (
    <div className={`flex items-end justify-between gap-3 ${className}`}>
      {group}
      {action}
    </div>
  );
}

export default SectionHeader;
