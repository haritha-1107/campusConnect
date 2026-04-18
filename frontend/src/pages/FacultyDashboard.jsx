import { useEffect, useState } from 'react';
import { createEvent, fetchEvents } from '../api/eventApi.js';
import { fetchAnnouncements } from '../api/announcementApi.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function FacultyDashboard() {
  const { user } = useAuth();
  const [form, setForm] = useState({ title: '', description: '', date: '' });
  const [events, setEvents] = useState([]);
  const [anns, setAnns] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    const [{ data: evData }, { data: anData }] = await Promise.all([
      fetchEvents({ limit: 5 }),
      fetchAnnouncements({ limit: 5 }),
    ]);
    setEvents(evData);
    setAnns(anData);
  };

  useEffect(() => { load(); }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');
    try {
      await createEvent({ ...form, date: new Date(form.date) });
      setForm({ title: '', description: '', date: '' });
      setSuccess('Event published successfully.');
      await load();
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to create event.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="card p-5 bg-gradient-to-r from-blue-600 to-blue-500 text-white">
        <div className="text-lg font-semibold">Faculty Dashboard — {user?.name}</div>
        <div className="text-blue-100 text-sm mt-1">{user?.department}</div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Create Event */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Create Event</h2>
            {success && <div className="bg-green-50 text-green-700 text-sm px-4 py-2 rounded-lg mb-3">{success}</div>}
            {error && <div className="bg-red-50 text-red-600 text-sm px-4 py-2 rounded-lg mb-3">{error}</div>}
            <form onSubmit={onSubmit} className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                <input className="input" placeholder="e.g. Technical Symposium 2025" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea className="input min-h-[90px]" placeholder="Describe the event..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time</label>
                <input className="input" type="datetime-local" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required />
              </div>
              <button className="btn-primary" disabled={submitting}>{submitting ? 'Publishing...' : 'Publish Event'}</button>
            </form>
          </div>

          {/* Recent Events */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Recent Events</h3>
            <div className="space-y-3">
              {events.length === 0
                ? <p className="text-sm text-gray-400">No events yet.</p>
                : events.map(ev => (
                  <div key={ev._id} className="card p-4 flex gap-4">
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{ev.title}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{new Date(ev.date).toLocaleString('en-IN')}</div>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">{ev.description}</p>
                    </div>
                    <div className="text-xs text-gray-400 shrink-0">{ev.participants?.length || 0} registered</div>
                  </div>
                ))
              }
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Recent Announcements</h3>
          <div className="space-y-3">
            {anns.length === 0
              ? <p className="text-sm text-gray-400">No announcements.</p>
              : anns.map(a => (
                <div key={a._id} className="card p-3">
                  <div className="font-medium text-sm text-gray-800">{a.title}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{new Date(a.createdAt).toLocaleDateString('en-IN')}</div>
                </div>
              ))
            }
          </div>
        </aside>
      </div>
    </div>
  );
}
