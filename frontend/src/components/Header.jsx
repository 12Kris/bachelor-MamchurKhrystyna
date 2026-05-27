import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import Button from './Button';
import Brand from './Brand';

const activeLinkStyle = 'text-rose-500 px-3 py-2 rounded-lg text-base font-semibold';
const normalLinkStyle = 'text-slate-700 hover:text-slate-900 hover:bg-white px-3 py-2 rounded-lg text-base font-medium transition-colors';

function getNavLinkClass({ isActive }) {
  if (isActive) return activeLinkStyle;
  return normalLinkStyle;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { name, isLoggedIn } = useAuth();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/70 backdrop-blur-md border-b border-rose-100/60">
      <div className="w-full px-6 sm:px-10 h-16 flex items-center justify-between gap-6">

        <Brand className="text-lg sm:text-xl shrink-0" />

        <nav className="hidden md:flex items-center gap-2">
          <NavLink to="/" end className={getNavLinkClass}>Home</NavLink>
          <NavLink to="/ai-match" className={getNavLinkClass}>AI Match</NavLink>
          <NavLink to="/vacancies" className={getNavLinkClass}>Vacancies</NavLink>
        </nav>

        <div className="hidden md:block shrink-0">
          {isLoggedIn ? (
            <Button
              as={Link}
              to="/profile"
              variant="secondary"
              className="text-slate-800 text-base px-4 py-2 rounded-lg shadow-sm"
            >
              <User className="w-4 h-4 text-rose-500" />
              {name}
            </Button>
          ) : (
            <Button as={Link} to="/sign-in" className="text-base px-4 py-2 rounded-lg">
              Log in
            </Button>
          )}
        </div>

        <button
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-white transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 flex flex-col gap-2">
          <NavLink to="/" end className={getNavLinkClass} onClick={closeMenu}>Home</NavLink>
          <NavLink to="/ai-match" className={getNavLinkClass} onClick={closeMenu}>AI Match</NavLink>
          <NavLink to="/vacancies" className={getNavLinkClass} onClick={closeMenu}>Vacancies</NavLink>
          <div className="pt-2 border-t border-slate-100 mt-1">
            {isLoggedIn ? (
              <Button
                as={Link}
                to="/profile"
                onClick={closeMenu}
                variant="secondary"
                className="w-full text-slate-700 text-sm px-4 py-2.5 rounded-lg"
              >
                <User className="w-4 h-4 text-rose-500" />
                {name}
              </Button>
            ) : (
              <Button
                as={Link}
                to="/sign-in"
                onClick={closeMenu}
                className="w-full text-sm px-4 py-2.5 rounded-lg"
              >
                Log in
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
