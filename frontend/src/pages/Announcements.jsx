import { useEffect, useState } from 'react';
import { fetchAnnouncements, createAnnouncement, deleteAnnouncement } from '../api/announcementApi.js';
import AnnouncementCard from '../components/AnnouncementCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Announcements() {
  const { user } = useAuth();
  const [anns, setAnns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [form, setForm] = useState({ title: '', message: '' });

  const load = async () => {
    setLoading(true);
    const { data } = await fetchAnnouncements(q ? { q } : {});
    setAnns(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const canPost = user && (user.role === 'faculty' || user.role === 'admin');

  const onSubmit = async (e) => {
    e.preventDefault();
    await createAnnouncement(form);
    setForm({ title: '', message: '' });
    await load();
  };

  const onDelete = async (id) => {
    await deleteAnnouncement(id);
    await load();
  };

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Announcements</h2>
      <div className="flex gap-2">
        <input className="input" placeholder="Search announcements" value={q} onChange={e=>setQ(e.target.value)} />
        <button className="px-4 rounded-lg border" onClick={load}>Search</button>
      </div>

      {canPost && (
        <form onSubmit={onSubmit} className="card p-5 space-y-3">
          <div className="text-lg font-semibold">Post Announcement</div>
          <input className="input" placeholder="Title" value={form.title} onChange={(e)=>setForm({...form, title:e.target.value})} required />
          <textarea className="input min-h-[100px]" placeholder="Message" value={form.message} onChange={(e)=>setForm({...form, message:e.target.value})} required />
          <button className="btn-primary self-start">Publish</button>
        </form>
      )}

      {loading ? <div>Loading...</div> : (
        anns.length === 0 ? <div>No announcements found.</div> : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {anns.map(a => (
              <div key={a._id} className="relative">
                <AnnouncementCard ann={a} />
                {user?.role === 'admin' && (
                  <button onClick={()=>onDelete(a._id)} className="absolute top-3 right-3 text-sm text-red-600">Delete</button>
                )}
              </div>
            ))}
          </div>
        )
      )}
    </section>
  );
}
