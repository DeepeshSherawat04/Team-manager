// components/tasks/TaskFilter.jsx
import React from 'react';
import { Search, X } from 'lucide-react';

const STATUSES   = [{ v:'all', l:'All'}, {v:'todo', l:'To Do'}, {v:'in-progress', l:'In Progress'}, {v:'done', l:'Done'}];
const PRIORITIES = [{ v:'all', l:'All Priority'}, {v:'low', l:'Low'}, {v:'medium', l:'Medium'}, {v:'high', l:'High'}];

const pillBase = {
  padding: '5px 13px', borderRadius: 99, fontSize: 12.5,
  fontWeight: 500, border: '1px solid #e5e7eb',
  background: 'transparent', color: '#374151',
  cursor: 'pointer', transition: 'all 0.12s',
  fontFamily: "'Inter',sans-serif", whiteSpace: 'nowrap',
};
const pillActive = {
  ...pillBase,
  background: '#0d2b25', color: 'white', border: '1px solid #0d2b25',
};

const activeFilters = (s, p, proj, q) => {
  const out = [];
  if (s    !== 'all') out.push({ key:'s',    label: `Status: ${s}` });
  if (p    !== 'all') out.push({ key:'p',    label: `Priority: ${p}` });
  if (proj !== 'all') out.push({ key:'proj', label: 'Project filter' });
  if (q)              out.push({ key:'q',    label: `"${q}"` });
  return out;
};

const TaskFilter = ({
  statusFilter, onStatusChange,
  priorityFilter, onPriorityChange,
  searchQuery, onSearchChange,
  projectFilter, onProjectChange,
  projects = [],
}) => {
  const active = activeFilters(statusFilter, priorityFilter, projectFilter, searchQuery);
  const clearAll = () => { onStatusChange('all'); onPriorityChange('all'); onProjectChange('all'); onSearchChange(''); };

  return (
    <div style={{
      background: 'white', border: '1px solid #e5e7eb',
      borderRadius: 12, padding: '16px 20px',
      display: 'flex', flexDirection: 'column', gap: 14,
      boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    }}>

      {/* Top row: search + project select */}
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: 1, maxWidth: 300 }}>
          <Search size={14} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#9ca3af' }} />
          <input
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            placeholder="Search tasks…"
            style={{
              width: '100%', boxSizing:'border-box',
              padding: '9px 12px 9px 36px',
              border: '1px solid #e5e7eb', borderRadius: 8,
              fontSize: 13, fontFamily:"'Inter',sans-serif",
              background:'#f9fafb', color:'#111827', outline:'none',
            }}
            onFocus={e => { e.target.style.borderColor='#2d7a60'; e.target.style.boxShadow='0 0 0 3px rgba(45,122,96,0.1)'; e.target.style.background='#fff'; }}
            onBlur={e  => { e.target.style.borderColor='#e5e7eb'; e.target.style.boxShadow='none'; e.target.style.background='#f9fafb'; }}
          />
        </div>

        {/* Project select */}
        {projects.length > 0 && (
          <select
            value={projectFilter}
            onChange={e => onProjectChange(e.target.value)}
            style={{
              padding: '9px 12px', border:'1px solid #e5e7eb',
              borderRadius: 8, fontSize: 13,
              fontFamily:"'Inter',sans-serif", background:'#f9fafb',
              color: projectFilter !== 'all' ? '#0d2b25' : '#6b7280',
              fontWeight: projectFilter !== 'all' ? 600 : 400,
              outline:'none', cursor:'pointer',
            }}
          >
            <option value="all">All Projects</option>
            {projects.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
          </select>
        )}

        {/* Clear all */}
        {active.length > 0 && (
          <button
            onClick={clearAll}
            style={{
              display:'flex', alignItems:'center', gap:4,
              fontSize:12.5, color:'#dc2626', fontWeight:500,
              background:'none', border:'none', cursor:'pointer',
              marginLeft:'auto', fontFamily:"'Inter',sans-serif",
            }}
          >
            <X size={13} /> Clear filters
          </button>
        )}
      </div>

      {/* Status pills */}
      <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
        <span style={{ fontSize:12, color:'#9ca3af', fontWeight:500, marginRight:4 }}>Status</span>
        {STATUSES.map(({ v, l }) => (
          <button key={v} onClick={() => onStatusChange(v)}
            style={statusFilter === v ? pillActive : pillBase}>
            {l}
          </button>
        ))}

        <div style={{ width:1, height:18, background:'#e5e7eb', margin:'0 4px' }} />

        <span style={{ fontSize:12, color:'#9ca3af', fontWeight:500, marginRight:4 }}>Priority</span>
        {PRIORITIES.map(({ v, l }) => (
          <button key={v} onClick={() => onPriorityChange(v)}
            style={priorityFilter === v ? { ...pillActive, background:'#1a4a3a', borderColor:'#1a4a3a' } : pillBase}>
            {l}
          </button>
        ))}
      </div>

      {/* Active filter chips */}
      {active.length > 0 && (
        <div style={{ display:'flex', alignItems:'center', gap:6, paddingTop:4, borderTop:'1px solid #f3f4f6' }}>
          <span style={{ fontSize:11.5, color:'#9ca3af' }}>Active:</span>
          {active.map(a => (
            <span key={a.key} style={{
              fontSize:11.5, padding:'2px 10px', borderRadius:99,
              background:'#f0fdf4', color:'#166534',
              border:'1px solid #bbf7d0', fontWeight:500,
            }}>
              {a.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskFilter;