import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import About from './pages/About'
import Profile from './pages/Profile'
import Vacancies from './pages/Vacancies'
import VacancyDetail from './pages/VacancyDetail'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import SavedJobs from './pages/SavedJobs'
import AiMatch from './pages/AiMatch'

function App() {
  const location = useLocation();

  const isAuthPage = location.pathname === '/sign-in' || location.pathname === '/sign-up';

  return (
    <>
      {!isAuthPage && <Header />}
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/vacancies" element={<Vacancies />} />
        <Route path="/vacancies/:id" element={<VacancyDetail />} />
        <Route path="/saved-jobs" element={<SavedJobs />} />
        <Route path="/ai-match" element={<AiMatch />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
      </Routes>
    </>
  );
}

export default App;
