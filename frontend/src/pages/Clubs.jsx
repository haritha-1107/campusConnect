import { useEffect, useState } from 'react';
import { fetchClubs, joinClub } from '../api/clubApi.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Clubs() {
  const { user } = useAuth();
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [joined, setJoined] = useState({});
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    const data = await fetchClubs();
    setClubs(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const onJoin = async (id) => {
    setError('');
    try {
      await joinClub(id, {});
      setJoined(prev => ({ ...prev, [id]: true }));
    } catch (e) {
      const msg = e?.response?.data?.message || 'Failed to join';
      setError(msg);
    }
  };

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Clubs</h2>
      {error && <div className="text-red-600 text-sm">{error}</div>}

      {loading ? <div className="text-gray-500">Loading...</div> : (
        clubs.length === 0 ? <div className="text-gray-500">No clubs found.</div> : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {clubs.map(c => (
              <div key={c._id} className="card p-5 flex flex-col gap-2">
                {c.logo && <img src={c.logo} alt="logo" className="w-12 h-12 rounded-lg object-cover" />}
                <div className="font-semibold text-lg">{c.name}</div>
                <div className="text-sm text-gray-500">Faculty: {c.facultyIncharge?.name || 'N/A'}</div>
                <p className="text-gray-700 text-sm">{c.description}</p>
                {user?.role === 'student' && (
                  joined[c._id]
                    ? <span className="text-green-600 text-sm font-medium">Joined ✓</span>
                    : <button className="btn-primary mt-1 text-sm" onClick={() => onJoin(c._id)}>Join Club</button>
                )}
              </div>
            ))}
          </div>
        )
      )}
    </section>
  );
}
