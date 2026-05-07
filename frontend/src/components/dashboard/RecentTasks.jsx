// components/dashboard/RecentTasks.jsx
import React from 'react';
import { CheckCircle, Clock, Circle, Inbox } from 'lucide-react';

const STATUS = {
  done:          { Icon: CheckCircle, color: '#16a34a', bg: '#f0fdf4', textColor: '#166534', label: 'Done'        },
  'in-progress': { Icon: Clock,       color: '#3b82f6', bg: '#eff6ff', textColor: '#1d4ed8', label: 'In Progress' },
  todo:          { Icon: Circle,      color: '#9ca3af', bg: '#f9fafb', textColor: '#6b7280', label: 'To Do'       },
};

const RecentTasks = ({ tasks }) => {
  return (
    <div style={{
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: 14,
      padding: '22px 24px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      fontFamily: "'Inter',sans-serif",
      display: 'flex', flexDirection: 'column', gap: 16,
    }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 17, fontWeight: 600, color: '#0d2b25', margin: 0,
          }}>
            Recent Activity
          </h3>
          <p style={{ fontSize: 12, color: '#9ca3af', margin: '3px 0 0' }}>
            Latest task updates
          </p>
        </div>
        {tasks.length > 0 && (
          <span style={{
            fontSize: 11, fontWeight: 700,
            background: '#0d2b25', color: 'white',
            borderRadius: 99, padding: '2px 10px',
          }}>
            {tasks.length}
          </span>
        )}
      </div>

      {/* List */}
      {tasks.length === 0 ? (
        <div style={{
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: '32px 16px', textAlign: 'center',
          border: '1.5px dashed #e5e7eb', borderRadius: 10,
        }}>
          <Inbox size={32} color="#d1d5db" style={{ marginBottom: 10 }} />
          <p style={{ fontSize: 13.5, color: '#9ca3af', margin: 0, fontWeight: 500 }}>
            No recent activity
          </p>
          <p style={{ fontSize: 12, color: '#d1d5db', margin: '4px 0 0' }}>
            Tasks you update will appear here
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {tasks.map((task, i) => {
            const s = STATUS[task.status] || STATUS.todo;
            const { Icon } = s;
            const isLast = i === tasks.length - 1;

            return (
              <div
                key={task._id}
                style={{
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', gap: 12,
                  padding: '10px 12px',
                  borderRadius: 9,
                  borderBottom: isLast ? 'none' : '1px solid #f9fafb',
                  transition: 'background 0.12s',
                  cursor: 'default',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                {/* Left: icon + text */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                    background: s.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={14} color={s.color} strokeWidth={2} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={{
                      fontSize: 13, fontWeight: 600, color: '#0d2b25',
                      margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                      {task.title}
                    </p>
                    <p style={{ fontSize: 11.5, color: '#9ca3af', margin: '2px 0 0' }}>
                      {task.project?.name || 'No project'}
                    </p>
                  </div>
                </div>

                {/* Right: badge + date */}
                <div style={{
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'flex-end', gap: 4, flexShrink: 0,
                }}>
                  <span style={{
                    fontSize: 10, fontWeight: 700, padding: '2px 8px',
                    borderRadius: 99, background: s.bg, color: s.textColor,
                    letterSpacing: '0.04em',
                  }}>
                    {s.label.toUpperCase()}
                  </span>
                  <span style={{ fontSize: 10.5, color: '#d1d5db' }}>
                    {new Date(task.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RecentTasks;