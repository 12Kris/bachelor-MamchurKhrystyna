import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function BackLink({ to, onClick, children = 'Back', className = '' }) {
  const cls = `inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 mb-6 transition-colors ${className}`;
  const content = (
    <>
      <ArrowLeft className="w-4 h-4" />
      {children}
    </>
  );

  if (to) {
    return <Link to={to} className={cls}>{content}</Link>;
  }
  return <button onClick={onClick} className={cls}>{content}</button>;
}

export default BackLink;
