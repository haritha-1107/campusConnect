import { useEffect, useState } from 'react';
import { fetchCirculars, createCircular, deleteCircular, updateCircular } from '../api/circularApi.js';
import { uploadImage } from '../api/uploadApi.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Circulars() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [dept, setDept] = useState('ALL');
  const [form, setForm] = useState({ title: '', description: '', department: 'ALL', attachment: '' });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data } = await fetchCirculars({ q: q || undefined, dept: dept || undefined });
    setItems(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const canManage = user && (user.role === 'faculty' || user.role === 'admin');

  const onUpload = async () => {
    if (!file) return;
    setUploading(true);
    try {
      const { url } = await uploadImage(file);
      setForm(prev => ({ ...prev, attachment: url }));
    } finally { setUploading(false); }
  };

  const onCreate = async (e) => {
    e.preventDefault();
    await createCircular(form);
    setForm({ title: '', description: '', department: 'ALL', attachment: '' });
    setFile(null);
    await load();
  };

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Circulars</h2>
      <div className="flex gap-2">
        <input className="input" placeholder="Search circulars" value={q} onChange={e=>setQ(e.target.value)} />
        <select className="input" value={dept} onChange={e=>setDept(e.target.value)}>
          <option value="ALL">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="MECH">MECH</option>
        </select>
        <button className="px-4 rounded-lg border" onClick={load}>Filter</button>
      </div>

      {canManage && (
        <form onSubmit={onCreate} className="card p-5 space-y-3">
          <div className="text-lg font-semibold">Publish Circular</div>
          <input className="input" placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required />
          <textarea className="input min-h-[100px]" placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
          <select className="input" value={form.department} onChange={(e)=>setForm({...form, department:e.target.value})}>
            <option value="ALL">All</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="MECH">MECH</option>
          </select>
          <div className="flex flex-col gap-2">
            <input type="file" accept="application/pdf,image/*" onChange={(e)=>setFile(e.target.files?.[0] || null)} />
            <div className="flex items-center gap-2">
              <button type="button" className="px-3 py-2 rounded-lg border" onClick={onUpload} disabled={!file || uploading}>{uploading ? 'Uploading...' : 'Upload Attachment'}</button>
              {form.attachment && <span className="text-sm text-green-700">Attached ✓</span>}
            </div>
          </div>
          <button className="btn-primary self-start">Publish</button>
        </form>
      )}

      {loading ? <div>Loading...</div> : (
        items.length === 0 ? <div>No circulars found.</div> : (
          <div className="space-y-3">
            {items.map(c => (
              <div key={c._id} className="card p-5">
                <div className="flex justify-between">
                  <div>
                    <div className="font-semibold text-lg">{c.title}</div>
                    <div className="text-sm text-gray-600">{c.department} • {new Date(c.createdAt).toLocaleString()}</div>
                  </div>
                  {user?.role === 'admin' && (
                    <button className="text-red-600" onClick={async ()=>{ await deleteCircular(c._id); await load(); }}>Delete</button>
                  )}
                </div>
                <p className="mt-2 text-gray-700">{c.description}</p>
                {c.attachment && (
                  <a className="text-primary-600 underline mt-2 inline-block" href={c.attachment} target="_blank" rel="noreferrer">View Attachment</a>
                )}
              </div>
            ))}
          </div>
        )
      )}
    </section>
  );
}
