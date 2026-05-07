// components/tasks/TaskList.jsx
import React from 'react';
import TaskCard from './TaskCard';
import Loader from '../common/Loader';
import { Inbox, Circle, Clock, CheckCircle } from 'lucide-react';

const COLUMNS = [
  {
    key: 'todo',
    title: 'To Do',
    Icon: Circle,
    accent: '#9ca3af',
    headerBg: '#f9fafb',
    dot: '#9ca3af',
  },
  {
    key: 'in-progress',
    title: 'In Progress',
    Icon: Clock,
    accent: '#3b82f6',
    headerBg: '#eff6ff',
    dot: '#3b82f6',
  },
  {
    key: 'done',
    title: 'Done',
    Icon: CheckCircle,
    accent: '#16a34a',
    headerBg: '#f0fdf4',
    dot: '#16a34a',
  },
];

const TaskList = ({ tasks, onUpdate, onDelete, loading }) => {
  if (loading) return <Loader />;

  if (tasks.length === 0) {
    return (
      <div style={{
        background: 'white', border: '1px solid #e5e7eb',
        borderRadius: 14, padding: '64px 24px', textAlign: 'center',
      }}>
        <Inbox size={44} color="#d1d5db" style={{ margin: '0 auto 14px' }} />
        <h3 style={{ fontSize: 16, fontWeight: 600, color: '#0d2b25', margin: '0 0 6px' }}>
          No tasks found
        </h3>
        <p style={{ fontSize: 13.5, color: '#9ca3af', margin: 0 }}>
          Try adjusting your filters or create a new task
        </p>
      </div>
    );
  }

  const grouped = {
    todo:          tasks.filter(t => t.status === 'todo'),
    'in-progress': tasks.filter(t => t.status === 'in-progress'),
    done:          tasks.filter(t => t.status === 'done'),
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
      {COLUMNS.map(({ key, title, Icon, accent, headerBg, dot }) => {
        const count = grouped[key].length;
        return (
          <div key={key} style={{
            background: 'white',
            border: '1px solid #e5e7eb',
            borderRadius: 14,
            overflow: 'hidden',
            display: 'flex', flexDirection: 'column',
            minHeight: 400,
          }}>
            {/* Column header */}
            <div style={{
              background: headerBg,
              borderBottom: `2px solid ${accent}22`,
              padding: '14px 16px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%', background: dot,
                  boxShadow: `0 0 0 3px ${dot}22`,
                }} />
                <Icon size={14} color={accent} strokeWidth={2} />
                <span style={{
                  fontSize: 13, fontWeight: 600, color: '#0d2b25',
                  fontFamily: "'Inter',sans-serif",
                }}>
                  {title}
                </span>
              </div>
              <span style={{
                fontSize: 11.5, fontWeight: 700,
                background: count > 0 ? accent : '#e5e7eb',
                color: count > 0 ? 'white' : '#9ca3af',
                borderRadius: 99, padding: '2px 9px',
                transition: 'all 0.2s',
              }}>
                {count}
              </span>
            </div>

            {/* Cards */}
            <div style={{
              padding: 12, flex: 1,
              display: 'flex', flexDirection: 'column', gap: 10,
              overflowY: 'auto', maxHeight: 640,
            }}>
              {grouped[key].length === 0 ? (
                <div style={{
                  flex: 1, display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  padding: '32px 16px', textAlign: 'center',
                  border: '1.5px dashed #e5e7eb', borderRadius: 10,
                  margin: 4,
                }}>
                  <div style={{ fontSize: 22, marginBottom: 6 }}>
                    {key === 'todo' ? '📋' : key === 'in-progress' ? '⚡' : '✅'}
                  </div>
                  <p style={{ fontSize: 12, color: '#d1d5db', margin: 0 }}>
                    No {title.toLowerCase()} tasks
                  </p>
                </div>
              ) : (
                grouped[key].map(task => (
                  <TaskCard key={task._id} task={task} onUpdate={onUpdate} onDelete={onDelete} />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskList;