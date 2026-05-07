// pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { CheckSquare, FolderKanban, AlertTriangle, TrendingUp, Clock } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import TaskChart from '../components/dashboard/TaskChart';
import RecentTasks from '../components/dashboard/RecentTasks';
import Loader from '../components/common/Loader';
import api from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchDashboardData(); }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, activityRes] = await Promise.all([
        api.get('/dashboard/stats'),
        api.get('/dashboard/recent-activity'),
      ]);
      if (statsRes.data.success)    setStats(statsRes.data.data);
      if (activityRes.data.success) setRecentTasks(activityRes.data.data);
    } catch {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (!stats)  return (
    <div style={{ textAlign: 'center', padding: '60px 0', color: '#6b7280' }}>
      Failed to load dashboard data
    </div>
  );

  return (
    <div style={{ padding: '32px 0', display: 'flex', flexDirection: 'column', gap: 28 }}>

      {/* ── Header banner ── */}
      <div style={{
        background: '#0d2b25',
        borderRadius: 14, padding: '28px 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.5)', marginBottom: 6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Overview
          </p>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 26, fontWeight: 600, color: 'white',
            margin: 0, lineHeight: 1.2,
          }}>
            Dashboard <span style={{ fontStyle: 'italic', fontWeight: 400 }}>— your team at a glance.</span>
          </h1>
        </div>
        <div style={{
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.14)',
          borderRadius: 10, padding: '12px 20px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: 'white', lineHeight: 1 }}>
            {stats.completionRate}%
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>
            Completion rate
          </div>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        <StatsCard title="Total Tasks"    value={stats.totalTasks}    icon={<CheckSquare size={20}  />} color="teal"   />
        <StatsCard title="Total Projects" value={stats.totalProjects} icon={<FolderKanban size={20}/>} color="purple" />
        <StatsCard title="Overdue Tasks"  value={stats.overdueTasks}  icon={<AlertTriangle size={20}/>} color="red"   />
        <StatsCard title="Recent (7 days)" value={stats.recentTasks} icon={<Clock size={20}        />} color="green" />
      </div>

      {/* ── Chart + Recent activity ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <TaskChart statusCounts={stats.statusCounts} />
        <RecentTasks tasks={recentTasks} />
      </div>

      {/* ── Status breakdown ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {[
          { label: 'To Do',       value: stats.statusCounts.todo,           dot: '#9ca3af' },
          { label: 'In Progress', value: stats.statusCounts['in-progress'],  dot: '#3b82f6' },
          { label: 'Completed',   value: stats.statusCounts.done,            dot: '#16a34a' },
        ].map(({ label, value, dot }) => (
          <div key={label} style={{
            background: 'white', border: '1px solid #e5e7eb',
            borderRadius: 12, padding: '18px 20px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: dot }} />
              <span style={{ fontSize: 13, color: '#374151', fontWeight: 500 }}>{label}</span>
            </div>
            <span style={{ fontSize: 22, fontWeight: 700, color: '#0d2b25' }}>{value}</span>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Dashboard;