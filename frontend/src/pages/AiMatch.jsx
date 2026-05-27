import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResume } from '../hooks/useResume';
import { useMatches } from '../hooks/useMatches';
import { useSavedJobs } from '../hooks/useSavedJobs';
import { useAuth } from '../hooks/useAuth';
import { useRotatingStep } from '../hooks/useRotatingStep';
import LoginModal from '../components/LoginModal';
import { MatchListSkeleton } from '../components/Skeleton';
import CvDropzone from '../components/aimatch/CvDropzone';
import AnalyzingState from '../components/aimatch/AnalyzingState';
import MatchFeed from '../components/aimatch/MatchFeed';

const LOADING_STEPS = [
  'Reading your CV…',
  'Analysing your skills…',
  'Generating embeddings…',
  'Finding best matches…',
];

function AiMatch() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { resume, loaded: resumeLoaded } = useResume();
  const {
    matches,
    skillGaps,
    loading: matchesLoading,
    refreshing,
    error,
    refetch,
    uploadAndMatch,
  } = useMatches({ hasResume: !!resume });
  const { toggleSave, isSaved } = useSavedJobs();

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [pendingFile, setPendingFile] = useState(null);
  const [pendingSaveJob, setPendingSaveJob] = useState(null);
  const [uploadError, setUploadError] = useState(null);

  const loadingStep = useRotatingStep(LOADING_STEPS, matchesLoading);

  function handleToggleSave(job) {
    if (!isLoggedIn) {
      setPendingSaveJob(job);
      setShowLoginModal(true);
      return;
    }
    toggleSave(job);
  }

  async function doUpload(file) {
    setUploadError(null);
    try {
      await uploadAndMatch(file);
    } catch (err) {
      setUploadError(err.message || 'Upload failed');
    }
  }

  function handleLoginSuccess() {
    setShowLoginModal(false);
    if (pendingFile) {
      doUpload(pendingFile);
      setPendingFile(null);
    }
    if (pendingSaveJob) {
      toggleSave(pendingSaveJob);
      setPendingSaveJob(null);
    }
  }

  function pickFile(file) {
    if (!file) return;
    if (!isLoggedIn) {
      setPendingFile(file);
      setShowLoginModal(true);
      return;
    }
    doUpload(file);
  }

  const initializing = isLoggedIn && !resumeLoaded;
  const analyzingFirstTime = !resume && matchesLoading;
  const showUpload = !initializing && !resume && !analyzingFirstTime;
  const showAnalyzing = !initializing && analyzingFirstTime;
  const showFeed = !initializing && !!resume;

  return (
    <>
      {showLoginModal && (
        <LoginModal
          onSuccess={handleLoginSuccess}
          onClose={() => { setShowLoginModal(false); setPendingFile(null); }}
        />
      )}

      <div
        className={`min-h-screen px-4 py-20 ${showUpload || showAnalyzing ? 'flex items-center justify-center' : ''}`}
        style={{
          backgroundColor: '#fff',
          backgroundImage: 'radial-gradient(circle, #fda4af 1.5px, transparent 1.5px)',
          backgroundSize: '28px 28px',
        }}
      >
        <div className="max-w-2xl w-full mx-auto">

          {initializing && (
            <div className="bg-white border border-rose-100 rounded-3xl p-5 sm:p-6">
              <MatchListSkeleton count={3} />
            </div>
          )}

          {showAnalyzing && <AnalyzingState step={loadingStep} />}

          {showUpload && (
            <CvDropzone
              uploadError={uploadError}
              isLoggedIn={isLoggedIn}
              onPickFile={pickFile}
            />
          )}

          {showFeed && (
            <MatchFeed
              resume={resume}
              matches={matches}
              skillGaps={skillGaps}
              matchesLoading={matchesLoading}
              refreshing={refreshing}
              error={error}
              loadingStep={loadingStep}
              onRefetch={refetch}
              onOpen={(job) => navigate(`/vacancies/${job.id}`, { state: { job } })}
              onToggleSave={handleToggleSave}
              isSaved={isSaved}
            />
          )}

        </div>
      </div>
    </>
  );
}

export default AiMatch;
