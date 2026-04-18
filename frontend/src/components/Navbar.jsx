import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'}`;

  const roleBadgeColor = {
    admin: 'bg-red-100 text-red-700',
    faculty: 'bg-blue-100 text-blue-700',
    student: 'bg-green-100 text-green-700',
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-bold text-gray-800 text-lg">Campus Connect</span>
        </Link>

        {user ? (
          <div className="flex items-center gap-1">
            <nav className="flex items-center gap-1 mr-3">
              <NavLink to="/events" className={linkClass}>Events</NavLink>
              <NavLink to="/announcements" className={linkClass}>Announcements</NavLink>
              <NavLink to="/circulars" className={linkClass}>Circulars</NavLink>
              <NavLink to="/clubs" className={linkClass}>Clubs</NavLink>
              <NavLink to="/forum" className={linkClass}>Forum</NavLink>
              {user.role === 'student' && <NavLink to="/dashboard/student" className={linkClass}>Dashboard</NavLink>}
              {user.role === 'faculty' && <NavLink to="/dashboard/faculty" className={linkClass}>Dashboard</NavLink>}
              {user.role === 'admin' && <NavLink to="/dashboard/admin" className={linkClass}>Admin</NavLink>}
            </nav>
            <NavLink to="/profile" className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-100">
              <div className="w-7 h-7 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-semibold text-xs">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div className="text-left hidden md:block">
                <div className="text-sm font-medium text-gray-800 leading-none">{user.name}</div>
                <span className={`badge mt-0.5 ${roleBadgeColor[user.role]}`}>{user.role}</span>
              </div>
            </NavLink>
            <button
              className="ml-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100"
              onClick={() => { logout(); navigate('/'); }}
            >
              Logout
            </button>
          </div>
        ) : (
          <nav className="flex items-center gap-2">
            <Link to="/login" className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100">Login</Link>
            <Link to="/register" className="btn-primary text-sm">Get Started</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
