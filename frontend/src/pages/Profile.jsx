import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { updateProfileApi, myRegistrationsApi } from '../api/authApi.js';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ name: '', department: '' });
  const [registrations, setRegistrations] = useState([]);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) setForm({ name: user.name || '', department: user.department || '', password: '' });
    if (user?.role === 'student') {
      myRegistrationsApi().then(d => setRegistrations(d.registrations || [])).catch(() => {});
    }
  }, [user]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    setError('');
    try {
      const { message, user: u } = await updateProfileApi(form);
      setUser(u);
      setMsg(message);
      setForm(f => ({ ...f, password: '' }));
    } catch (e) {
      setError('Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  const roleBadge = { student: 'bg-green-100 text-green-700', faculty: 'bg-blue-100 text-blue-700', admin: 'bg-red-100 text-red-700' };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="card p-6 flex items-center gap-4">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-2xl">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <div className="text-xl font-bold text-gray-800">{user?.name}</div>
          <div className="text-sm text-gray-500">{user?.email}</div>
          <span className={`badge mt-1 ${roleBadge[user?.role]}`}>{user?.role}</span>
        </div>
      </div>

      {/* Edit Form */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Edit Profile</h3>
        {msg && <div className="bg-green-50 text-green-700 text-sm px-4 py-2 rounded-lg mb-3">{msg}</div>}
        {error && <div className="bg-red-50 text-red-600 text-sm px-4 py-2 rounded-lg mb-3">{error}</div>}
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <input className="input" placeholder="e.g. CSE, ECE" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} />
          </div>
          <button className="btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
        </form>
      </div>

      {/* Registered Events */}
      {user?.role === 'student' && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Registered Events</h3>
          {registrations.length === 0 ? (
            <p className="text-sm text-gray-400">You haven't registered for any events yet.</p>
          ) : (
            <div className="space-y-3">
              {registrations.map(r => (
                <div key={r._id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-700 text-lg">📅</div>
                  <div>
                    <div className="font-medium text-gray-800 text-sm">{r.event?.title || 'Event'}</div>
                    <div className="text-xs text-gray-500">
                      {r.event?.date
                        ? new Date(r.event.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
                        : 'Date TBD'}
                    </div>
                  </div>
                  <span className="ml-auto badge bg-green-100 text-green-700">Registered</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
