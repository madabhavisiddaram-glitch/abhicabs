import React, { useEffect, useState, useCallback } from 'react';
import { getLeads, getStats, updateLeadStatus } from './api';
import LeadsTable from './components/LeadsTable';
import LeadDetail from './components/LeadDetail';

export default function App() {
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState(null);
  const [selected, setSelected] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');

  const load = useCallback(async () => {
    const res = await getLeads({ status: statusFilter || undefined, search: search || undefined });
    setLeads(res.data);
    const s = await getStats();
    setStats(s.data);
  }, [statusFilter, search]);

  useEffect(() => {
    load();
    const t = setInterval(load, 15000); // simple polling refresh
    return () => clearInterval(t);
  }, [load]);

  const handleStatusChange = async (id, status) => {
    await updateLeadStatus(id, status);
    await load();
    setSelected((s) => (s && s._id === id ? { ...s, status } : s));
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h1>Abhi Cabs</h1>
        <p>WhatsApp Leads Dashboard</p>
        {stats && (
          <>
            <div className="stat-card"><div className="num">{stats.total}</div><div className="label">Total leads</div></div>
            {stats.byStatus.map((s) => (
              <div className="stat-card" key={s._id}>
                <div className="num">{s.count}</div>
                <div className="label">{s._id}</div>
              </div>
            ))}
          </>
        )}
      </aside>

      <main className="main">
        <div className="toolbar">
          <input
            placeholder="Search name, number, address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All statuses</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="ABANDONED">ABANDONED</option>
            <option value="HANDED_OFF_TO_HUMAN">HANDED_OFF_TO_HUMAN</option>
          </select>
        </div>

        <LeadsTable leads={leads} onSelect={setSelected} />
      </main>

      {selected && (
        <LeadDetail lead={selected} onClose={() => setSelected(null)} onStatusChange={handleStatusChange} />
      )}
    </div>
  );
}
