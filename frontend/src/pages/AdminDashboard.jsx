import { useEffect, useMemo, useState } from 'react';
import { fetchStats, fetchUsers, updateUserRole } from '../api/adminApi.js';
import DashboardCard from '../components/DashboardCard.jsx';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, events: 0, announcements: 0 });
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState('');
  const [search, setSearch] = useState('');

  const load = async () => {
    const [s, u] = await Promise.all([fetchStats(), fetchUsers(filter ? { role: filter } : {})]);
    setStats(s);
    setUsers(u);
  };

  useEffect(() => { load(); }, []);

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const roleData = useMemo(() => {
    const counts = { student: 0, faculty: 0, admin: 0 };
    users.forEach(u => { counts[u.role] = (counts[u.role] || 0) + 1; });
    return [
      { name: 'Students', value: counts.student },
      { name: 'Faculty', value: counts.faculty },
      { name: 'Admins', value: counts.admin },
    ];
  }, [users]);

  const COLORS = ['#4f46e5', '#0891b2', '#dc2626'];
  const roleBadge = { student: 'bg-green-100 text-green-700', faculty: 'bg-blue-100 text-blue-700', admin: 'bg-red-100 text-red-700' };

  const changeRole = async (id, role) => {
    await updateUserRole(id, role);
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="card p-5 bg-gradient-to-r from-red-600 to-red-500 text-white">
        <div className="text-lg font-semibold">Admin Dashboard</div>
        <div className="text-red-100 text-sm mt-1">Manage users, events, and announcements</div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <DashboardCard title="Total Users" value={stats.users} icon="👥" color="indigo" />
        <DashboardCard title="Total Events" value={stats.events} icon="📅" color="green" />
        <DashboardCard title="Announcements" value={stats.announcements} icon="📢" color="amber" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Users Table */}
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
            <h3 className="text-lg font-semibold text-gray-800">Users</h3>
            <div className="flex gap-2 flex-wrap">
              <input className="input w-40" placeholder="Search name/email" value={search} onChange={e => setSearch(e.target.value)} />
              <select className="input w-32" value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="">All roles</option>
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
                <option value="admin">Admin</option>
              </select>
              <button className="btn-secondary text-sm" onClick={load}>Filter</button>
            </div>
          </div>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b border-gray-100">
                  <th className="py-2 pr-4 font-medium">Name</th>
                  <th className="py-2 pr-4 font-medium">Email</th>
                  <th className="py-2 pr-4 font-medium">Dept</th>
                  <th className="py-2 pr-4 font-medium">Role</th>
                  <th className="py-2 font-medium">Change Role</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u._id} className="border-t border-gray-50 hover:bg-gray-50">
                    <td className="py-2.5 pr-4 font-medium text-gray-800">{u.name}</td>
                    <td className="py-2.5 pr-4 text-gray-500">{u.email}</td>
                    <td className="py-2.5 pr-4 text-gray-500">{u.department || '—'}</td>
                    <td className="py-2.5 pr-4">
                      <span className={`badge ${roleBadge[u.role]}`}>{u.role}</span>
                    </td>
                    <td className="py-2.5">
                      <select className="input w-28 text-xs" value={u.role} onChange={e => changeRole(u._id, e.target.value)}>
                        <option value="student">Student</option>
                        <option value="faculty">Faculty</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="card p-5">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">User Breakdown</h3>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={roleData} dataKey="value" nameKey="name" outerRadius={80} label={({ name, value }) => `${name}: ${value}`}>
                  {roleData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 space-y-1">
            {roleData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full" style={{ background: COLORS[i] }} />
                <span className="text-gray-600">{d.name}</span>
                <span className="ml-auto font-medium">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
