import DotsLoader from '../DotsLoader';

function AnalyzingState({ step }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16">
      <p
        key={step}
        className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-rose-500 to-orange-400 bg-clip-text text-transparent mb-3"
      >
        {step}
      </p>
      <p className="text-sm text-slate-400 mb-6">This may take a few seconds</p>
      <DotsLoader />
    </div>
  );
}

export default AnalyzingState;
