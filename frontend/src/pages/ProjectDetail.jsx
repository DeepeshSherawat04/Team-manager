// pages/ProjectDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ArrowLeft, FolderKanban, Pencil, CalendarDays, User, Tag } from 'lucide-react';
import MemberList from '../components/projects/MemberList';
import Loader from '../components/common/Loader';
import projectService from '../services/projectService';
import { useAuth } from '../context/AuthContext';

const BRAND = '#162c24';

/* ── Helpers ─────────────────────────────────────── */

const STATUS_MAP = {
  active:    { dot: '#16a34a', bg: '#f0fdf4', color: '#166534', label: 'Active'    },
  completed: { dot: '#3b82f6', bg: '#eff6ff', color: '#1d4ed8', label: 'Completed' },
  'on-hold': { dot: '#f59e0b', bg: '#fffbeb', color: '#92400e', label: 'On Hold'   },
  archived:  { dot: '#9ca3af', bg: '#f9fafb', color: '#6b7280', label: 'Archived'  },
};

const StatusBadge = ({ status }) => {
  const s = STATUS_MAP[status?.toLowerCase()] || STATUS_MAP.active;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 10px', borderRadius: 99,
      background: s.bg, color: s.color,
      fontSize: 11, fontWeight: 700, letterSpacing: '0.05em',
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.dot, flexShrink: 0 }} />
      {s.label.toUpperCase()}
    </span>
  );
};

const MetaItem = ({ icon: Icon, label, value }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13, color: '#6b7280' }}>
    <Icon size={14} color="#9ca3af" />
    <span>{label}:</span>
    <span style={{ fontWeight: 600, color: '#374151' }}>{value}</span>
  </span>
);

/* ── Section card wrapper ─────────────────────────── */
const Card = ({ children, style }) => (
  <div style={{
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    padding: '20px 24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    ...style,
  }}>
    {children}
  </div>
);

const SectionLabel = ({ children }) => (
  <p style={{
    fontSize: 10, fontWeight: 700,
    letterSpacing: '0.12em', textTransform: 'uppercase',
    color: '#9ca3af', margin: '0 0 10px',
  }}>
    {children}
  </p>
);

/* ── Main component ───────────────────────────────── */
const ProjectDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchProject(); }, [id]);

  const fetchProject = async () => {
    try {
      setLoading(true);
      const res = await projectService.getProjectById(id);
      if (res.success) setProject(res.data);
    } catch {
      toast.error('Failed to load project details');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async (memberData) => {
    const res = await projectService.addMember(id, memberData);
    if (res.success) {
      toast.success('Member added!');
      setProject(res.data);
    }
  };

  const handleRemoveMember = async (userId) => {
    if (!window.confirm('Remove this member from the project?')) return;
    const res = await projectService.removeMember(id, userId);
    if (res.success) {
      toast.success('Member removed!');
      setProject(res.data);
    }
  };

  const isAdmin = () => {
    if (!project || !user) return false;
    return (
      project.createdBy._id === user._id ||
      project.members.some(m => m.user._id === user._id && m.role === 'admin') ||
      user.role === 'admin'
    );
  };

  if (loading) return <Loader />;

  if (!project) return (
    <div style={{ textAlign: 'center', padding: '80px 0' }}>
      <FolderKanban size={40} color="#d1d5db" style={{ margin: '0 auto 12px' }} />
      <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 16 }}>Project not found</p>
      <Link to="/projects" style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: '8px 16px', border: '1px solid #d1d5db', borderRadius: 8,
        color: '#374151', fontSize: 13, fontWeight: 500,
        textDecoration: 'none', background: '#fff',
      }}>
        <ArrowLeft size={14} /> Back to Projects
      </Link>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '24px 0' }}>

      {/* ── Dark header card ── */}
      <div style={{
        background: BRAND,
        borderRadius: 12,
        padding: '20px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        boxShadow: '0 2px 8px rgba(22,44,36,0.18)',
      }}>
        {/* Left: back + title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
          <Link
            to="/projects"
            style={{
              flexShrink: 0,
              width: 32, height: 32, borderRadius: 8,
              background: 'rgba(255,255,255,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', textDecoration: 'none', transition: 'background 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          >
            <ArrowLeft size={15} />
          </Link>

          <div style={{ minWidth: 0 }}>
            <p style={{
              fontSize: 10, fontWeight: 700, letterSpacing: '0.14em',
              textTransform: 'uppercase', color: '#86efac', margin: '0 0 3px',
            }}>
              Project
            </p>
            <h1 style={{
              fontSize: 20, fontWeight: 700, color: '#fff',
              margin: 0, display: 'flex', alignItems: 'center', gap: 8,
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              <FolderKanban size={18} color="#86efac" />
              {project.name}
            </h1>
          </div>
        </div>

        {/* Right: Edit button */}
        {isAdmin() && (
          <button
            style={{
              flexShrink: 0,
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '7px 14px', borderRadius: 8,
              background: '#fff', color: BRAND,
              border: 'none', cursor: 'pointer',
              fontSize: 13, fontWeight: 600,
            }}
          >
            <Pencil size={13} /> Edit
          </button>
        )}
      </div>

      {/* ── Description card ── */}
      <Card>
        <SectionLabel>Description</SectionLabel>
        <p style={{
          fontSize: 14, color: project.description ? '#374151' : '#9ca3af',
          lineHeight: 1.6, margin: '0 0 16px',
          fontStyle: project.description ? 'normal' : 'italic',
        }}>
          {project.description || 'No description provided'}
        </p>

        {/* Meta row */}
        <div style={{
          paddingTop: 14, borderTop: '1px solid #f3f4f6',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14,
        }}>
          <StatusBadge status={project.status} />
          <MetaItem
            icon={CalendarDays}
            label="Created"
            value={new Date(project.createdAt).toLocaleDateString('en-GB', {
              day: 'numeric', month: 'short', year: 'numeric',
            })}
          />
          <MetaItem icon={User} label="By" value={project.createdBy.name} />
        </div>
      </Card>

      {/* ── Team Members ── */}
      <MemberList
        members={project.members}
        onAddMember={handleAddMember}
        onRemoveMember={handleRemoveMember}
        isAdmin={isAdmin()}
      />

      {/* ── Tasks card ── */}
      <Card>
        <SectionLabel>Tasks</SectionLabel>
        <Link
          to={`/tasks?project=${project._id}`}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontSize: 13, fontWeight: 600, color: BRAND,
            textDecoration: 'none',
          }}
          onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
          onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
        >
          <Tag size={14} />
          View all tasks for this project →
        </Link>
      </Card>
    </div>
  );
};

export default ProjectDetail;