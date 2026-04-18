export default function AnnouncementCard({ ann }) {
  const timeAgo = (date) => {
    const diff = Math.floor((Date.now() - new Date(date)) / 1000);
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <div className="card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <div className="font-semibold text-gray-800">{ann.title}</div>
          <div className="text-xs text-gray-400 mt-0.5">
            Posted by {ann.postedBy?.name || 'Admin'} · {timeAgo(ann.createdAt)}
          </div>
          <p className="mt-2 text-sm text-gray-600 line-clamp-3">{ann.message}</p>
        </div>
        <span className="badge bg-indigo-50 text-indigo-600 shrink-0">Notice</span>
      </div>
    </div>
  );
}
