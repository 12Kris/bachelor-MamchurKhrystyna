import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Sparkles, Languages } from 'lucide-react';
import useVacancyDetail from '../hooks/useVacancyDetail';
import { useSavedJobs } from '../hooks/useSavedJobs';
import { useAuth } from '../hooks/useAuth';
import { PageLoader } from '../components/DotsLoader';
import Card from '../components/Card';
import IconTile from '../components/IconTile';
import Badge from '../components/Badge';
import BackLink from '../components/BackLink';
import GradientPage from '../components/GradientPage';
import JobActions from '../components/JobActions';
import LoginModal from '../components/LoginModal';
import VacancyHeaderCard from '../components/vacancies/VacancyHeaderCard';
import VacancyDescription from '../components/vacancies/VacancyDescription';
import { getMatchBadge } from '../utils/jobUtils';
import { fetchFullDescription } from '../services/vacanciesApi';

function VacancyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { vacancy: job, isLoading, error } = useVacancyDetail(id, location.state?.job);
  const { toggleSave, isSaved } = useSavedJobs();
  const { isLoggedIn } = useAuth();
  const [wantsToSave, setWantsToSave] = useState(false);

  const [readyId, setReadyId] = useState(null);
  useEffect(() => {
    const t = setTimeout(() => setReadyId(id), 2500);
    return () => clearTimeout(t);
  }, [id]);
  const minTimePassed = readyId === id;

  const [descState, setDescState] = useState({ id: null, desc: null });
  useEffect(() => {
    let cancelled = false;
    fetchFullDescription(id)
      .then((desc) => { if (!cancelled) setDescState({ id, desc: desc || null }); })
      .catch(() => { if (!cancelled) setDescState({ id, desc: null }); });
    return () => { cancelled = true; };
  }, [id]);

  function handleToggleSave() {
    if (!isLoggedIn) { setWantsToSave(true); return; }
    if (job) toggleSave(job);
  }

  function handleLoginSuccess() {
    if (wantsToSave && job) toggleSave(job);
    setWantsToSave(false);
  }

  const descLoading = descState.id !== id;
  const fullDescription =
    (descState.id === id ? descState.desc : null) || job?.description || '';

  if (isLoading || descLoading || !minTimePassed) {
    return <PageLoader label="Loading vacancy" />;
  }

  if (error || !job) {
    return (
      <GradientPage className="flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-3">Job not found</h1>
          <button onClick={() => navigate(-1)} className="text-rose-500 font-semibold hover:underline">
            Go back
          </button>
        </div>
      </GradientPage>
    );
  }

  const matchBadge = getMatchBadge(job.score);
  const languages = job.languages || [];

  return (
    <GradientPage className="px-4 py-20 pb-32 sm:pb-20">
      {wantsToSave && !isLoggedIn && (
        <LoginModal onSuccess={handleLoginSuccess} onClose={() => setWantsToSave(false)} />
      )}

      <div className="max-w-2xl mx-auto">
        <BackLink onClick={() => navigate(-1)} />

        <VacancyHeaderCard
          job={job}
          matchBadge={matchBadge}
          isSaved={isSaved(job.id)}
          onToggleSave={handleToggleSave}
        />

        {job.matchReason && (
          <Card className="p-5 mb-4 flex items-start gap-3">
            <IconTile className="w-9 h-9 rounded-xl">
              <Sparkles className="w-4 h-4 text-rose-500" />
            </IconTile>
            <div>
              <p className="font-bold text-slate-800 text-sm">Why this matches you</p>
              <p className="text-sm text-slate-600 mt-0.5">{job.matchReason}</p>
            </div>
          </Card>
        )}

        {languages.length > 0 && (
          <Card className="p-6 sm:p-8 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <IconTile className="w-9 h-9 rounded-xl">
                <Languages className="w-4 h-4 text-rose-500" />
              </IconTile>
              <h2 className="font-extrabold text-slate-900 text-lg">Languages</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {languages.map((l, i) => (
                <Badge key={i} variant="slate" className="text-sm px-3 py-1.5 font-medium">
                  {l.name}{l.level ? ` · ${l.level}` : ''}
                </Badge>
              ))}
            </div>
          </Card>
        )}

        <VacancyDescription
          serverSections={job.sections}
          fullDescription={fullDescription}
          jobUrl={job.url}
        />
      </div>

      <JobActions
        compact
        className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-rose-100 px-4 py-3"
        url={job.url}
        onToggleSave={handleToggleSave}
        isSaved={isSaved(job.id)}
      />
    </GradientPage>
  );
}

export default VacancyDetail;
