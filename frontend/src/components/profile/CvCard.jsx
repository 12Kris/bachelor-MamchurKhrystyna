import { useRef, useState } from 'react';
import { FileText, Upload, Trash2, Download } from 'lucide-react';
import { useResume } from '../../hooks/useResume';
import { useAuth } from '../../hooks/useAuth';
import { API_URL } from '../../config/api';
import { CVRowSkeleton } from '../Skeleton';
import Card from '../Card';
import IconButton from '../IconButton';
import IconTile from '../IconTile';
import Alert from '../Alert';

function CvCard() {
  const fileInputRef = useRef(null);
  const { token } = useAuth();
  const { resume, loading: resumeLoading, uploading, uploadResume, deleteResume } = useResume();
  const [uploadError, setUploadError] = useState(null);

  async function handleDownload() {
    try {
      const res = await fetch(`${API_URL}/api/resume/download`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = resume?.originalName || 'cv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error('Download failed:', err);
    }
  }

  async function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setUploadError(null);
    try {
      await uploadResume(file);
    } catch (err) {
      setUploadError(err.message || 'Upload failed. Please try again.');
    }
    e.target.value = '';
  }

  return (
    <Card className="p-6 mb-4">
      <h2 className="font-bold text-slate-800 mb-4">My CV</h2>

      {resumeLoading ? (
        <CVRowSkeleton />

      ) : uploading ? (
        <div className="space-y-4">
          <CVRowSkeleton />
          <p className="text-sm text-slate-500">Analysing your CV…</p>
        </div>

      ) : resume ? (
        <div className="flex items-center gap-3 mb-4">
          <IconTile className="w-10 h-10 rounded-xl">
            <FileText className="w-5 h-5 text-rose-500" />
          </IconTile>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-800 truncate">{resume.originalName}</p>
            <p className="text-xs text-slate-400">
              {resume.uploadedAt
                ? `Uploaded ${new Date(resume.uploadedAt).toLocaleDateString()}`
                : 'Uploaded'}
            </p>
          </div>
          <IconButton
            onClick={handleDownload}
            className="text-slate-400 hover:text-rose-500"
            title="Download CV"
          >
            <Download className="w-4 h-4" />
          </IconButton>
          <IconButton
            onClick={() => fileInputRef.current.click()}
            className="text-slate-400 hover:text-rose-500"
            title="Replace CV"
          >
            <Upload className="w-4 h-4" />
          </IconButton>
          <IconButton
            onClick={deleteResume}
            className="text-slate-400 hover:text-red-400"
            title="Delete CV"
          >
            <Trash2 className="w-4 h-4" />
          </IconButton>
        </div>

      ) : (
        <button
          onClick={() => fileInputRef.current.click()}
          className="w-full flex items-center gap-3 border-2 border-dashed border-rose-200 hover:border-rose-400 hover:bg-rose-50 rounded-2xl px-4 py-4 transition-colors"
        >
          <IconTile className="w-10 h-10 rounded-xl">
            <Upload className="w-5 h-5 text-rose-500" />
          </IconTile>
          <div className="text-left">
            <p className="text-sm font-semibold text-slate-800">Upload your CV</p>
            <p className="text-xs text-slate-400">PDF or DOCX — up to 5 MB</p>
          </div>
        </button>
      )}

      {uploadError && <Alert className="mt-3">{uploadError}</Alert>}

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx"
        onChange={handleFileChange}
        className="hidden"
      />
    </Card>
  );
}

export default CvCard;
