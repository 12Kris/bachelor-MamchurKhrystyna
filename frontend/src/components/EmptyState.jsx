import Card from './Card';

function EmptyState({ icon, title, text, action, className = '' }) {
  const Icon = icon;
  return (
    <Card className={`p-8 text-center ${className}`}>
      {Icon && <Icon className="w-10 h-10 text-slate-200 fill-slate-200 mx-auto mb-3" />}
      {title && <p className="text-slate-700 font-semibold mb-1">{title}</p>}
      {text && <p className="text-slate-500 text-sm">{text}</p>}
      {action && <div className="mt-2">{action}</div>}
    </Card>
  );
}

export default EmptyState;
