import { useEffect, useState } from 'react';
import { fetchEvents, registerEvent } from '../api/eventApi.js';

export default function EventList({ showRegister = false }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [registering, setRegistering] = useState(null);
  const [registered, setRegistered] = useState({});
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    const { data } = await fetchEvents(query ? { q: query } : {});
    setEvents(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleRegister = async (eventId) => {
    setRegistering(eventId);
    setError('');
    try {
      await registerEvent(eventId, {});
      setRegistered(prev => ({ ...prev, [eventId]: true }));
      setSelected(null);
    } catch (e) {
      setError(e?.response?.data?.message || 'Registration failed');
    } finally {
      setRegistering(null);
    }
  };

  const formatDate = (date) => new Date(date).toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input className="input" placeholder="Search events..." value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && load()} />
        <button className="btn-secondary text-sm" onClick={load}>Search</button>
      </div>

      {error && <div className="bg-red-50 text-red-600 text-sm px-4 py-2 rounded-lg">{error}</div>}

      {loading ? (
        <div className="text-gray-400 text-sm">Loading events...</div>
      ) : events.length === 0 ? (
        <div className="card p-8 text-center text-gray-400">No events found.</div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {events.map(ev => (
            <div
              key={ev._id}
              className="card p-5 flex flex-col gap-2 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setSelected(ev)}
            >
              {ev.posterUrl && <img src={ev.posterUrl} alt="poster" className="rounded-lg w-full h-36 object-cover" />}
              <div className="font-semibold text-gray-800">{ev.title}</div>
              <div className="text-xs text-gray-500">📅 {new Date(ev.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
              <p className="text-sm text-gray-600 line-clamp-2">{ev.description}</p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-gray-400">{ev.participants?.length || 0} registered</span>
                {showRegister && (
                  registered[ev._id]
                    ? <span className="badge bg-green-100 text-green-700">Registered ✓</span>
                    : <span className="badge bg-indigo-50 text-indigo-600">Click to view & register</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Event Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 space-y-4" onClick={e => e.stopPropagation()}>
            {selected.posterUrl && <img src={selected.posterUrl} alt="poster" className="rounded-xl w-full h-48 object-cover" />}
            <div>
              <h2 className="text-xl font-bold text-gray-800">{selected.title}</h2>
              <div className="text-sm text-gray-500 mt-1">📅 {formatDate(selected.date)}</div>
              <div className="text-sm text-gray-500">👥 {selected.participants?.length || 0} students registered</div>
              {selected.createdBy?.name && <div className="text-sm text-gray-500">👤 Organized by {selected.createdBy.name}</div>}
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{selected.description}</p>
            <div className="flex gap-3 pt-2">
              {showRegister && (
                registered[selected._id]
                  ? <span className="badge bg-green-100 text-green-700 px-4 py-2">You are registered ✓</span>
                  : (
                    <button
                      className="btn-primary flex-1"
                      disabled={registering === selected._id}
                      onClick={() => handleRegister(selected._id)}
                    >
                      {registering === selected._id ? 'Registering...' : 'Register for this Event'}
                    </button>
                  )
              )}
              <button className="btn-secondary" onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
