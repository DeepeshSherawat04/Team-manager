// components/projects/ProjectCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FolderKanban, Users, Calendar, ArrowRight, Trash2 } from 'lucide-react';

const STATUS = {
  active:    { bg: '#f0fdf4', color: '#166534', dot: '#16a34a', label: 'Active'    },
  completed: { bg: '#eff6ff', color: '#1d4ed8', dot: '#3b82f6', label: 'Completed' },
  archived:  { bg: '#f9fafb', color: '#6b7280', dot: '#9ca3af', label: 'Archived'  },
};

const ProjectCard = ({ project, onDelete }) => {
  const s = STATUS[project.status] || STATUS.active;

  return (
    <div
      style={{
        background: 'white',
        border: '1px solid #e5e7eb',
        borderRadius: 14,
        overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        transition: 'box-shadow 0.15s, transform 0.12s',
        fontFamily: "'Inter',sans-serif",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 6px 20px rgba(13,43,37,0.1)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
        e.currentTarget.style.transform = 'none';
      }}
    >
      {/* ── Accent top bar ── */}
      <div style={{ height: 4, background: s.dot }} />

      {/* ── Card body ── */}
      <div style={{ padding: '18px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 8, flexShrink: 0,
              background: '#f0fdf4', border: '1px solid #bbf7d0',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <FolderKanban size={16} color="#0d2b25" strokeWidth={1.75} />
            </div>
            <h3 style={{
              fontSize: 15, fontWeight: 600, color: '#0d2b25',
              margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {project.name}
            </h3>
          </div>

          {/* Status badge */}
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            padding: '3px 10px', borderRadius: 99, flexShrink: 0,
            background: s.bg, color: s.color,
            fontSize: 10.5, fontWeight: 700, letterSpacing: '0.05em',
          }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.dot }} />
            {s.label.toUpperCase()}
          </span>
        </div>

        {/* Description */}
        <p style={{
          fontSize: 13, color: '#6b7280', margin: 0, lineHeight: 1.55,
          display: '-webkit-box', WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {project.description || 'No description provided.'}
        </p>

        {/* Meta */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '10px 0', borderTop: '1px solid #f3f4f6', borderBottom: '1px solid #f3f4f6',
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#9ca3af' }}>
            <Users size={13} />
            {project.members?.length || 0} member{(project.members?.length || 0) !== 1 ? 's' : ''}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#9ca3af' }}>
            <Calendar size={13} />
            {new Date(project.createdAt).toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' })}
          </span>
        </div>

        {/* Footer actions */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link
            to={`/projects/${project._id}`}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              fontSize: 13, fontWeight: 600, color: '#0d2b25',
              textDecoration: 'none', padding: '6px 14px',
              background: '#f0fdf4', borderRadius: 8,
              border: '1px solid #bbf7d0',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#dcfce7'}
            onMouseLeave={e => e.currentTarget.style.background = '#f0fdf4'}
          >
            View Details <ArrowRight size={13} strokeWidth={2.5} />
          </Link>

          {onDelete && (
            <button
              onClick={() => onDelete(project._id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 4,
                fontSize: 12, color: '#d1d5db', fontWeight: 500,
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '6px 8px', borderRadius: 6, transition: 'all 0.12s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#dc2626'; e.currentTarget.style.background = '#fef2f2'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#d1d5db'; e.currentTarget.style.background = 'none'; }}
            >
              <Trash2 size={13} /> Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;