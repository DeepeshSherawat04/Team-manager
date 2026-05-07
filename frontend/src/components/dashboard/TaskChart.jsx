// components/dashboard/TaskChart.jsx
import React from 'react';
import { Circle, Clock, CheckCircle } from 'lucide-react';

const BARS = [
  { key: 'todo',         label: 'To Do',       Icon: Circle,      fill: '#9ca3af', track: '#f3f4f6', textColor: '#6b7280'  },
  { key: 'in-progress',  label: 'In Progress',  Icon: Clock,       fill: '#3b82f6', track: '#eff6ff', textColor: '#1d4ed8'  },
  { key: 'done',         label: 'Done',         Icon: CheckCircle, fill: '#16a34a', track: '#f0fdf4', textColor: '#166534'  },
];

const TaskChart = ({ statusCounts }) => {
  const total = (statusCounts.todo || 0) + (statusCounts['in-progress'] || 0) + (statusCounts.done || 0);
  const pct = (val) => total > 0 ? Math.round((val / total) * 100) : 0;

  return (
    <div style={{
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: 14,
      padding: '22px 24px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      fontFamily: "'Inter',sans-serif",
      display: 'flex', flexDirection: 'column', gap: 20,
    }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 17, fontWeight: 600, color: '#0d2b25', margin: 0,
          }}>
            Tasks by Status
          </h3>
          <p style={{ fontSize: 12, color: '#9ca3af', margin: '3px 0 0' }}>
            {total} task{total !== 1 ? 's' : ''} total
          </p>
        </div>
        {/* Donut-style summary */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          background: '#f9fafb', border: '1px solid #e5e7eb',
          borderRadius: 10, padding: '8px 14px',
        }}>
          {BARS.map(({ key, fill, label }) => (
            <div key={key} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: fill, lineHeight: 1 }}>
                {statusCounts[key] || 0}
              </div>
              <div style={{ fontSize: 9.5, color: '#9ca3af', marginTop: 2, letterSpacing: '0.03em' }}>
                {label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress bars */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {BARS.map(({ key, label, Icon, fill, track, textColor }) => {
          const count = statusCounts[key] || 0;
          const p = pct(count);
          return (
            <div key={key}>
              {/* Label row */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Icon size={13} color={fill} strokeWidth={2} />
                  <span style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>{label}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{
                    fontSize: 11.5, fontWeight: 700, color: textColor,
                    background: track, padding: '2px 8px', borderRadius: 99,
                  }}>
                    {p}%
                  </span>
                  <span style={{ fontSize: 12, color: '#9ca3af', minWidth: 16, textAlign: 'right' }}>
                    {count}
                  </span>
                </div>
              </div>

              {/* Track */}
              <div style={{
                width: '100%', height: 7, background: track,
                borderRadius: 99, overflow: 'hidden',
              }}>
                <div style={{
                  height: '100%', width: `${p}%`,
                  background: fill, borderRadius: 99,
                  transition: 'width 0.5s cubic-bezier(0.4,0,0.2,1)',
                  minWidth: p > 0 ? 7 : 0,
                }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Divider + footer */}
      <div style={{
        paddingTop: 14, borderTop: '1px solid #f3f4f6',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontSize: 12, color: '#9ca3af' }}>
          Completion rate
        </span>
        <span style={{
          fontSize: 14, fontWeight: 700, color: '#0d2b25',
          background: '#f0fdf4', padding: '2px 12px',
          borderRadius: 99, border: '1px solid #bbf7d0',
        }}>
          {pct(statusCounts.done || 0)}%
        </span>
      </div>
    </div>
  );
};

export default TaskChart;