import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { API_URL } from '../config/api';
import { useAuth } from '../hooks/useAuth';
import { useSavedJobs } from '../hooks/useSavedJobs';
import VacancyCard from '../components/VacancyCard';
import EmptyState from '../components/EmptyState';
import BackLink from '../components/BackLink';
import GradientPage from '../components/GradientPage';
import { PageLoader } from '../components/DotsLoader';

function SavedJobs() {
  const { token } = useAuth();
  const { toggleSave, savedIds } = useSavedJobs();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(() => !!localStorage.getItem('token'));

  useEffect(() => {
    if (!token) return;

    let cancelled = false;
    fetch(`${API_URL}/api/saved-jobs/full`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (cancelled) return;
        setJobs(data);
        setIsLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Failed to load saved jobs:', err);
        setIsLoading(false);
      });

    return () => { cancelled = true; };
  }, [token, savedIds.length]);

  if (isLoading) {
    return <PageLoader label="Loading saved jobs" />;
  }

  return (
    <GradientPage className="px-4 py-20">
      <div className="max-w-3xl mx-auto">

        <BackLink to="/profile">Back to Profile</BackLink>

        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Saved Jobs</h1>
          <p className="text-slate-500 text-sm mt-1">
            {jobs.length === 0 ? 'No saved jobs yet' : `${jobs.length} saved`}
          </p>
        </div>

        {jobs.length === 0 ? (
          <EmptyState
            icon={Heart}
            text="You haven't saved any jobs yet."
            action={
              <Link to="/vacancies" className="text-rose-500 font-semibold text-sm hover:underline">
                Browse vacancies
              </Link>
            }
          />
        ) : (
          <div className="flex flex-col gap-4">
            {jobs.map((job) => (
              <VacancyCard
                key={job.id}
                job={job}
                onOpen={() => navigate(`/vacancies/${job.id}`, { state: { job } })}
                onToggleSave={() => toggleSave(job)}
                isSaved
              />
            ))}
          </div>
        )}

      </div>
    </GradientPage>
  );
}

export default SavedJobs;
