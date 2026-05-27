function DotsLoader({ className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="w-3.5 h-3.5 rounded-full bg-rose-400 animate-bounce" style={{ animationDelay: '0ms' }} />
      <span className="w-3.5 h-3.5 rounded-full bg-rose-400 animate-bounce" style={{ animationDelay: '150ms' }} />
      <span className="w-3.5 h-3.5 rounded-full bg-rose-400 animate-bounce" style={{ animationDelay: '300ms' }} />
    </div>
  );
}

export function PageLoader({ label }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50">
      {label && (
        <p className="text-lg font-bold bg-gradient-to-r from-rose-500 to-orange-400 bg-clip-text text-transparent mb-5">
          {label}
        </p>
      )}
      <DotsLoader />
    </div>
  );
}

export default DotsLoader;
