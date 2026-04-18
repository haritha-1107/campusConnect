import { useEffect, useState } from 'react';
import { fetchPosts, createPost, deletePost, fetchComments, addComment } from '../api/forumApi.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Forum() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [form, setForm] = useState({ title: '', body: '' });
  const [showForm, setShowForm] = useState(false);
  const [comments, setComments] = useState({});
  const [commentText, setCommentText] = useState({});
  const [expanded, setExpanded] = useState({});

  const load = async () => {
    setLoading(true);
    const { data } = await fetchPosts(q ? { q } : {});
    setPosts(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const onCreate = async (e) => {
    e.preventDefault();
    await createPost(form);
    setForm({ title: '', body: '' });
    setShowForm(false);
    await load();
  };

  const toggleComments = async (postId) => {
    if (!expanded[postId]) {
      const data = await fetchComments(postId);
      setComments(prev => ({ ...prev, [postId]: data }));
    }
    setExpanded(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const onAddComment = async (postId) => {
    const body = commentText[postId];
    if (!body?.trim()) return;
    await addComment(postId, { body });
    setCommentText(prev => ({ ...prev, [postId]: '' }));
    const data = await fetchComments(postId);
    setComments(prev => ({ ...prev, [postId]: data }));
  };

  const timeAgo = (date) => {
    const diff = Math.floor((Date.now() - new Date(date)) / 1000);
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <section className="space-y-5 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Discussion Forum</h2>
        {user && (
          <button className="btn-primary text-sm" onClick={() => setShowForm(v => !v)}>
            {showForm ? 'Cancel' : '+ New Post'}
          </button>
        )}
      </div>

      {/* New Post Form */}
      {showForm && (
        <div className="card p-5">
          <h3 className="font-semibold text-gray-800 mb-3">Start a Discussion</h3>
          <form onSubmit={onCreate} className="space-y-3">
            <input className="input" placeholder="Title — what's your topic?" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
            <textarea className="input min-h-[100px]" placeholder="Describe your question or topic in detail..." value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} required />
            <button className="btn-primary text-sm">Post Discussion</button>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="flex gap-2">
        <input className="input" placeholder="Search discussions..." value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === 'Enter' && load()} />
        <button className="btn-secondary text-sm" onClick={load}>Search</button>
      </div>

      {/* Posts */}
      {loading ? (
        <div className="text-gray-400 text-sm">Loading discussions...</div>
      ) : posts.length === 0 ? (
        <div className="card p-8 text-center text-gray-400">No discussions yet. Be the first to start one!</div>
      ) : (
        <div className="space-y-4">
          {posts.map(p => (
            <div key={p._id} className="card p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-semibold text-xs shrink-0">
                    {p.user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">{p.user?.name || 'User'} · {timeAgo(p.createdAt)}</div>
                    <div className="font-semibold text-gray-800 mt-0.5">{p.title}</div>
                  </div>
                </div>
                {user?.role === 'admin' && (
                  <button className="text-xs text-red-500 hover:text-red-700 shrink-0" onClick={async () => { await deletePost(p._id); await load(); }}>Delete</button>
                )}
              </div>

              <p className="mt-3 text-sm text-gray-700 whitespace-pre-line">{p.body}</p>

              <div className="mt-4 border-t border-gray-100 pt-3">
                <button
                  className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                  onClick={() => toggleComments(p._id)}
                >
                  {expanded[p._id] ? 'Hide' : 'Show'} replies {comments[p._id] ? `(${comments[p._id].length})` : ''}
                </button>

                {expanded[p._id] && (
                  <div className="mt-3 space-y-2">
                    {comments[p._id]?.length === 0 && (
                      <p className="text-xs text-gray-400">No replies yet.</p>
                    )}
                    {comments[p._id]?.map(c => (
                      <div key={c._id} className="flex gap-2">
                        <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 text-xs shrink-0 mt-0.5">
                          {c.user?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div className="bg-gray-50 rounded-lg px-3 py-2 text-sm flex-1">
                          <span className="font-medium text-gray-700">{c.user?.name || 'User'}: </span>
                          <span className="text-gray-600">{c.body}</span>
                          <div className="text-xs text-gray-400 mt-0.5">{timeAgo(c.createdAt)}</div>
                        </div>
                      </div>
                    ))}
                    {user && (
                      <div className="flex gap-2 mt-2">
                        <input
                          className="input text-sm"
                          placeholder="Write a reply..."
                          value={commentText[p._id] || ''}
                          onChange={e => setCommentText(prev => ({ ...prev, [p._id]: e.target.value }))}
                          onKeyDown={e => e.key === 'Enter' && onAddComment(p._id)}
                        />
                        <button className="btn-primary text-sm px-3" onClick={() => onAddComment(p._id)}>Reply</button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
