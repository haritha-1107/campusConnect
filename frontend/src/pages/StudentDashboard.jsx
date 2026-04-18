import EventList from '../components/EventList.jsx';
import AnnouncementCard from '../components/AnnouncementCard.jsx';
import { useEffect, useState } from 'react';
import { fetchAnnouncements } from '../api/announcementApi.js';
import { myRegistrationsApi } from '../api/authApi.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [anns, setAnns] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    (async () => {
      const [{ data }, regs] = await Promise.all([
        fetchAnnouncements({ limit: 5 }),
        myRegistrationsApi(),
      ]);
      setAnns(data);
      setRegistrations(regs.registrations || []);
    })();
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="card p-5 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white">
        <div className="text-lg font-semibold">Welcome back, {user?.name} 👋</div>
        <div className="text-indigo-100 text-sm mt-1">{user?.department} · Student</div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Events */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">Upcoming Events</h2>
          <EventList showRegister={true} />
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Announcements */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Latest Announcements</h3>
            <div className="space-y-3">
              {anns.length === 0
                ? <p className="text-sm text-gray-400">No announcements yet.</p>
                : anns.map(a => <AnnouncementCard key={a._id} ann={a} />)
              }
            </div>
          </div>

          {/* Registered Events */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">My Registrations</h3>
            {registrations.length === 0
              ? <p className="text-sm text-gray-400">You haven't registered for any events yet.</p>
              : (
                <div className="space-y-2">
                  {registrations.map(r => (
                    <div key={r._id} className="card p-3">
                      <div className="font-medium text-sm text-gray-800">{r.event?.title || 'Event'}</div>
                      <div className="text-xs text-gray-500 mt-0.5">
                        {r.event?.date ? new Date(r.event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''}
                      </div>
                    </div>
                  ))}
                </div>
              )
            }
          </div>
        </aside>
      </div>
    </div>
  );
}
