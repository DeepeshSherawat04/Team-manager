// components/tasks/TaskCard.jsx
import React from 'react';
import { CheckCircle, Clock, Circle, Calendar, User, Folder } from 'lucide-react';

const STATUS = {
  done:        { label: 'Done',        bg: '#f0fdf4', color: '#166534', dot: '#16a34a' },
  'in-progress':{ label: 'In Progress', bg: '#eff6ff', color: '#1d4ed8', dot: '#3b82f6' },
  todo:        { label: 'To Do',       bg: '#f9fafb', color: '#374151', dot: '#9ca3af' },
};

const PRIORITY = {
  high:   { bg: '#fef2f2', color: '#991b1b', label: 'High'   },
  medium: { bg: '#fefce8', color: '#854d0e', label: 'Medium' },
  low:    { bg: '#f0fdf4', color: '#166534', label: 'Low'    },
};

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const status   = STATUS[task.status]   || STATUS.todo;
  const priority = PRIORITY[task.priority] || PRIORITY.medium;

  const isOverdue = task.status !== 'done' && task.dueDate && new Date(task.dueDate) < new Date();

  const StatusIcon = task.status === 'done' ? CheckCircle
    : task.status === 'in-progress' ? Clock : Circle;

  return (
    <div style={{
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: 12,
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      transition: 'box-shadow 0.15s, transform 0.1s',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(13,43,37,0.1)';
        e.currentTarget.style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
        e.currentTarget.style.transform = 'none';
      }}
    >
      {/* Top color bar */}
      <div style={{
        height: 3,
        background: task.status === 'done' ? '#16a34a'
          : task.status === 'in-progress' ? '#3b82f6' : '#e5e7eb',
      }} />

      <div style={{ padding: '16px 18px', flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>

        {/* Title row */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, flex: 1, minWidth: 0 }}>
            <StatusIcon
              size={16}
              color={task.status === 'done' ? '#16a34a' : task.status === 'in-progress' ? '#3b82f6' : '#9ca3af'}
              style={{ flexShrink: 0 }}
            />
            <h3 style={{
              fontSize: 14, fontWeight: 600,
              color: task.status === 'done' ? '#9ca3af' : '#0d2b25',
              textDecoration: task.status === 'done' ? 'line-through' : 'none',
              margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {task.title}
            </h3>
          </div>
          <span style={{
            fontSize: 10.5, fontWeight: 600, padding: '3px 8px',
            borderRadius: 99, background: priority.bg, color: priority.color,
            letterSpacing: '0.04em', flexShrink: 0,
          }}>
            {priority.label.toUpperCase()}
          </span>
        </div>

        {/* Description */}
        <p style={{
          fontSize: 12.5, color: '#6b7280', margin: 0,
          display: '-webkit-box', WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical', overflow: 'hidden',
          lineHeight: 1.5,
        }}>
          {task.description || 'No description provided.'}
        </p>

        {/* Meta row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: '#9ca3af' }}>
            <User size={11} />
            {task.assignedTo?.name || 'Unassigned'}
          </span>
          <span style={{
            display: 'flex', alignItems: 'center', gap: 4,
            fontSize: 11.5, color: isOverdue ? '#dc2626' : '#9ca3af', fontWeight: isOverdue ? 600 : 400,
          }}>
            <Calendar size={11} />
            {task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : 'No date'}
            {isOverdue && ' · Overdue'}
          </span>
          {task.project?.name && (
            <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: '#9ca3af' }}>
              <Folder size={11} />
              {task.project.name}
            </span>
          )}
        </div>

        {/* Status badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          background: status.bg, color: status.color,
          padding: '3px 10px', borderRadius: 99,
          fontSize: 11, fontWeight: 600, width: 'fit-content',
        }}>
          <div style={{ width: 5, height: 5, borderRadius: '50%', background: status.dot }} />
          {status.label}
        </div>
      </div>

      {/* Action footer */}
      <div style={{
        borderTop: '1px solid #f3f4f6',
        padding: '10px 18px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {task.status !== 'done' && (
            <button
              onClick={() => onUpdate(task._id, { status: 'done' })}
              style={{
                fontSize: 12, fontWeight: 500, color: '#16a34a',
                background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              }}
            >
              ✓ Mark Done
            </button>
          )}
          {task.status === 'todo' && (
            <button
              onClick={() => onUpdate(task._id, { status: 'in-progress' })}
              style={{
                fontSize: 12, fontWeight: 500, color: '#2563eb',
                background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              }}
            >
              → Start
            </button>
          )}
          {task.status === 'in-progress' && (
            <button
              onClick={() => onUpdate(task._id, { status: 'todo' })}
              style={{
                fontSize: 12, color: '#6b7280',
                background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              }}
            >
              ⏸ Pause
            </button>
          )}
        </div>
        <button
          onClick={() => onDelete(task._id)}
          style={{
            fontSize: 12, color: '#d1d5db',
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#dc2626'}
          onMouseLeave={e => e.currentTarget.style.color = '#d1d5db'}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;