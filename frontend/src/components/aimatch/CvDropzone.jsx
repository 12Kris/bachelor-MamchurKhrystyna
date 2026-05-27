import { useRef, useState } from 'react';
import { Upload, Sparkles } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import IconTile from '../IconTile';
import Alert from '../Alert';

function CvDropzone({ uploadError, isLoggedIn, onPickFile }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    onPickFile(e.dataTransfer.files[0]);
  }

  function handleDragOver(e) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave() {
    setIsDragging(false);
  }

  function handleFileChange(e) {
    const selected = e.target.files[0];
    e.target.value = '';
    onPickFile(selected);
  }

  return (
    <div className="bg-white border border-rose-100 rounded-3xl p-6 sm:p-8 shadow-sm">
      <SectionHeader icon={Sparkles} title="AI Match" className="mb-6" />

      {uploadError && <Alert className="mb-4">{uploadError}</Alert>}

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative overflow-hidden rounded-2xl border-2 border-dashed px-8 py-12 flex flex-col items-center transition-all mb-4 ${
          isDragging
            ? 'border-rose-400 bg-gradient-to-br from-rose-50 to-orange-50 scale-[0.99]'
            : 'border-rose-200 bg-rose-50/40 hover:border-rose-300 hover:bg-rose-50/60'
        }`}
      >
        <IconTile variant="bold" className="w-16 h-16 rounded-2xl mb-4 shadow-md">
          <Upload className="w-7 h-7 text-white" />
        </IconTile>
        <p className="text-slate-800 font-bold text-base mb-1">Drag & drop your CV here</p>
        <p className="text-slate-400 text-xs mb-5">PDF or DOCX — up to 5 MB</p>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="bg-white border border-rose-200 hover:border-rose-400 hover:bg-rose-50 text-rose-500 font-semibold px-5 py-2 rounded-xl text-sm transition-colors"
        >
          Browse files
        </button>
      </div>

      <input ref={fileInputRef} type="file" accept=".pdf,.docx" onChange={handleFileChange} className="hidden" />

      {!isLoggedIn && (
        <p className="text-center text-xs text-slate-400 mt-2">
          You'll need to sign in to analyze your CV
        </p>
      )}
    </div>
  );
}

export default CvDropzone;
