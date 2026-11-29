import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ activeTab, setActiveTab }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleTabClick = (tabName) => {
    if (setActiveTab) {
      setActiveTab(tabName);
    }
    navigate('/dashboard', { state: { tab: tabName } });
  };

  return (
    <header className="w-full bg-white py-5 px-6 sm:px-12 border-b border-slate-100">
      <div className="max-w-6xl mx-auto flex flex-col items-start gap-3">
        {/* Top Row: Bold Brand Wordmark */}
        <Link
          to={user ? '/dashboard' : '/login'}
          onClick={() => setActiveTab && setActiveTab('DEPOSIT_GUARD')}
          className="text-2xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap"
        >
          SplitRent & DepositGuard<span className="text-indigo-600">.</span>
        </Link>

        {/* Below Brand: Navigation Links + CTA Button */}
        <nav className="flex flex-col sm:flex-row sm:items-center items-start gap-3 sm:gap-6">
          {user ? (
            <>
              <button
                type="button"
                onClick={() => handleTabClick('DEPOSIT_GUARD')}
                className={`text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                  activeTab === 'DEPOSIT_GUARD'
                    ? 'text-indigo-600 font-semibold'
                    : 'text-slate-700 hover:text-indigo-600'
                }`}
              >
                Home
              </button>

              <button
                type="button"
                onClick={() => handleTabClick('DEPOSIT_GUARD')}
                className={`text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                  activeTab === 'DEPOSIT_GUARD'
                    ? 'text-indigo-600 font-semibold'
                    : 'text-slate-700 hover:text-indigo-600'
                }`}
              >
                DepositGuard
              </button>

              <button
                type="button"
                onClick={() => handleTabClick('SPLIT_RENT')}
                className={`text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                  activeTab === 'SPLIT_RENT'
                    ? 'text-indigo-600 font-semibold'
                    : 'text-slate-700 hover:text-indigo-600'
                }`}
              >
                SplitRent
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-md transition cursor-pointer whitespace-nowrap"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-slate-700 hover:text-indigo-600 transition whitespace-nowrap"
              >
                Home
              </Link>
              <Link
                to="/signup"
                className="text-sm font-medium text-slate-700 hover:text-indigo-600 transition whitespace-nowrap"
              >
                Sign Up
              </Link>
              <Link
                to="/login"
                className="bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-md transition whitespace-nowrap"
              >
                Login
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}