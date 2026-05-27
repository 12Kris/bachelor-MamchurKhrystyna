import { useEffect, useState } from 'react';
import { Sparkles, FileText } from 'lucide-react';

const STEPS = [
  'Reading your CV…',
  'Analysing your skills…',
  'Generating embeddings…',
  'Finding best matches…',
];

function ResumeAnalyzing({ fileName, compact = false, steps = STEPS }) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStepIndex((i) => (i + 1) % steps.length);
    }, 1800);
    return () => clearInterval(id);
  }, [steps.length]);

  if (compact) {
    return (
      <div className="flex items-center gap-3 bg-rose-50 border border-rose-200 rounded-2xl px-4 py-3">
        <div className="relative w-10 h-10 shrink-0">
          <span className="absolute inset-0 rounded-xl border-2 border-rose-200 border-t-rose-500 animate-spin" />
          <span className="absolute inset-0 flex items-center justify-center">
            <FileText className="w-4 h-4 text-rose-500" />
          </span>
        </div>
        <div className="min-w-0 flex-1">
          {fileName && (
            <p className="text-sm font-semibold text-slate-800 truncate">{fileName}</p>
          )}
          <p key={stepIndex} className="text-xs text-rose-500 font-medium">
            {steps[stepIndex]}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center text-center py-8">
      <div className="relative w-20 h-20 mb-5">
        <span className="absolute inset-0 rounded-2xl border-4 border-rose-100" />
        <span className="absolute inset-0 rounded-2xl border-4 border-transparent border-t-rose-500 animate-spin" />
        <span className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="w-7 h-7 text-rose-500" />
        </span>
      </div>

      <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-1">
        Analysing your CV
      </h2>
      {fileName && (
        <p className="text-xs text-slate-400 mb-4 truncate max-w-xs">{fileName}</p>
      )}

      <p key={stepIndex} className="text-sm font-semibold text-rose-500 mb-1">
        {steps[stepIndex]}
      </p>
      <p className="text-xs text-slate-400">This may take a few seconds</p>

      <div className="flex items-center gap-1.5 mt-5">
        {steps.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === stepIndex ? 'w-6 bg-rose-500' : 'w-1.5 bg-rose-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default ResumeAnalyzing;
