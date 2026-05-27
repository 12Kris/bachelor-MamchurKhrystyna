import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Heart } from 'lucide-react';
import { clearAuth } from '../hooks/useAuth';
import Card from '../components/Card';
import IconTile from '../components/IconTile';
import GradientPage from '../components/GradientPage';
import AccountInfoCard from '../components/profile/AccountInfoCard';
import CvCard from '../components/profile/CvCard';

function Profile() {
  const navigate = useNavigate();

  function handleSignOut() {
    clearAuth();
    navigate('/sign-in');
  }

  return (
    <GradientPage className="px-4 py-20">
      <div className="max-w-lg mx-auto">

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">My Profile</h1>

        <AccountInfoCard />

        <CvCard />

        <Card
          as={Link}
          to="/saved-jobs"
          className="w-full flex items-center gap-3 hover:border-rose-300 hover:bg-rose-50 p-5 mb-4 transition-colors"
        >
          <IconTile className="w-10 h-10 rounded-xl">
            <Heart className="w-5 h-5 text-rose-500" />
          </IconTile>
          <div>
            <p className="text-sm font-semibold text-slate-800">Saved Jobs</p>
            <p className="text-xs text-slate-400">View your bookmarked vacancies</p>
          </div>
        </Card>

        <button
          onClick={handleSignOut}
          className="w-full flex items-center justify-center gap-2 border border-rose-200 hover:border-rose-300 hover:bg-rose-50 text-rose-500 font-semibold py-3 rounded-xl transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>

      </div>
    </GradientPage>
  );
}

export default Profile;
