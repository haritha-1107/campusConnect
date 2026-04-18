import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const features = [
  { icon: '📅', title: 'Events', desc: 'Register for college events and workshops' },
  { icon: '📢', title: 'Announcements', desc: 'Stay updated with important notices' },
  { icon: '📄', title: 'Circulars', desc: 'Access department circulars and documents' },
  { icon: '🎯', title: 'Clubs', desc: 'Discover and join college clubs' },
  { icon: '💬', title: 'Forum', desc: 'Discuss and collaborate with peers' },
];

export default function Home() {
  const { user } = useAuth();

  const getDashboardLink = () => {
    if (user?.role === 'admin') return '/dashboard/admin';
    if (user?.role === 'faculty') return '/dashboard/faculty';
    return '/dashboard/student';
  };

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="grid lg:grid-cols-2 gap-10 items-center py-8">
        <div className="space-y-5">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Everything your campus needs, in one place
          </h1>
          <p className="text-gray-500 text-lg">
            Campus Connect brings students, faculty, and administration together — events, announcements, clubs, and discussions all in one portal.
          </p>
          {user ? (
            <div className="flex gap-3">
              <Link to={getDashboardLink()} className="btn-primary">Go to Dashboard</Link>
              <Link to="/events" className="btn-secondary">Browse Events</Link>
            </div>
          ) : (
            <div className="flex gap-3">
              <Link to="/register" className="btn-primary">Create Account</Link>
              <Link to="/login" className="btn-secondary">Login</Link>
            </div>
          )}
        </div>
        <div className="card p-2 shadow-md">
          <img
            alt="Campus"
            className="rounded-xl w-full object-cover h-72"
            src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1400&auto=format&fit=crop"
          />
        </div>
      </section>

      {/* Features */}
      <section>
        <h2 className="text-xl font-semibold text-gray-700 mb-4">What you can do</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {features.map(f => (
            <div key={f.title} className="card p-4 text-center space-y-2 hover:shadow-md transition-shadow">
              <div className="text-3xl">{f.icon}</div>
              <div className="font-semibold text-gray-800">{f.title}</div>
              <p className="text-xs text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
