// components/tasks/TaskForm.jsx
import React, { useState, useEffect } from 'react';
import { X, CheckSquare } from 'lucide-react';

const fieldBase = {
  width: '100%', boxSizing: 'border-box',
  padding: '10px 13px',
  border: '1px solid #e5e7eb', borderRadius: 9,
  fontSize: 13.5, fontFamily: "'Inter',sans-serif",
  background: '#f9fafb', color: '#111827',
  outline: 'none', transition: 'border-color 0.15s, box-shadow 0.15s',
};
const fieldFocused = {
  ...fieldBase,
  borderColor: '#2d7a60',
  boxShadow: '0 0 0 3px rgba(45,122,96,0.1)',
  background: '#fff',
};
const labelStyle = {
  display: 'block', fontSize: 11.5, fontWeight: 600,
  color: '#6b7280', marginBottom: 5,
  letterSpacing: '0.05em', textTransform: 'uppercase',
};

// ── Stateless focusable wrappers (hooks at top level of each component) ──

const FField = ({ name, type = 'text', value, onChange, placeholder, required, min }) => {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type} name={name} value={value}
      onChange={onChange} placeholder={placeholder}
      required={required} min={min}
      style={focused ? fieldFocused : fieldBase}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
};

const FSelect = ({ name, value, onChange, required, children }) => {
  const [focused, setFocused] = useState(false);
  return (
    <select
      name={name} value={value} onChange={onChange} required={required}
      style={focused ? fieldFocused : fieldBase}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {children}
    </select>
  );
};

const FTextarea = ({ name, value, onChange, placeholder, rows }) => {
  const [focused, setFocused] = useState(false);
  return (
    <textarea
      name={name} value={value}
      onChange={onChange} placeholder={placeholder} rows={rows}
      style={{
        ...(focused ? fieldFocused : fieldBase),
        resize: 'vertical', minHeight: 72,
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
};

// ── Main form ──

const TaskForm = ({ isOpen, onClose, onSubmit, projects, users, initialData = null }) => {
  const [formData, setFormData] = useState({
    title: '', description: '', projectId: '',
    assignedTo: '', priority: 'medium', dueDate: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        title:       initialData.title || '',
        description: initialData.description || '',
        projectId:   initialData.project?._id || '',
        assignedTo:  initialData.assignedTo?._id || '',
        priority:    initialData.priority || 'medium',
        dueDate:     initialData.dueDate ? initialData.dueDate.split('T')[0] : '',
      });
    } else {
      setFormData({ title:'', description:'', projectId:'', assignedTo:'', priority:'medium', dueDate:'' });
    }
  }, [initialData, isOpen]);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(formData);
      onClose();
      setFormData({ title:'', description:'', projectId:'', assignedTo:'', priority:'medium', dueDate:'' });
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(7,26,22,0.6)',
        backdropFilter: 'blur(3px)',
        zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24,
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'white', borderRadius: 16,
          width: '100%', maxWidth: 520,
          boxShadow: '0 24px 64px rgba(0,0,0,0.22)',
          overflow: 'hidden', fontFamily: "'Inter',sans-serif",
        }}
      >
        {/* ── Header ── */}
        <div style={{
          background: '#0d2b25', padding: '20px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <CheckSquare size={15} color="white" />
            </div>
            <div>
              <p style={{
                fontSize: 10.5, color: 'rgba(255,255,255,0.45)',
                margin: 0, letterSpacing: '0.08em', textTransform: 'uppercase',
              }}>
                {initialData ? 'Editing task' : 'New task'}
              </p>
              <h2 style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 18, fontWeight: 600, color: 'white', margin: 0,
              }}>
                {initialData ? 'Update Task' : 'Create a task'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.1)', border: 'none',
              borderRadius: 7, cursor: 'pointer',
              width: 30, height: 30, display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: 'rgba(255,255,255,0.7)',
            }}
          >
            <X size={15} />
          </button>
        </div>

        {/* ── Form body ── */}
        <form onSubmit={handleSubmit} style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 15 }}>

          {/* Title */}
          <div>
            <label style={labelStyle}>Task Title <span style={{ color:'#dc2626' }}>*</span></label>
            <FField
              name="title" value={formData.title} onChange={handleChange}
              placeholder="e.g. Design new onboarding flow" required
            />
          </div>

          {/* Description */}
          <div>
            <label style={labelStyle}>Description</label>
            <FTextarea
              name="description" value={formData.description}
              onChange={handleChange}
              placeholder="What needs to be done?" rows={3}
            />
          </div>

          {/* Project + Assignee */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={labelStyle}>Project <span style={{ color:'#dc2626' }}>*</span></label>
              <FSelect name="projectId" value={formData.projectId} onChange={handleChange} required>
                <option value="">Select project</option>
                {projects.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
              </FSelect>
            </div>
            <div>
              <label style={labelStyle}>Assign To <span style={{ color:'#dc2626' }}>*</span></label>
              <FSelect name="assignedTo" value={formData.assignedTo} onChange={handleChange} required>
                <option value="">Select member</option>
                {users.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
              </FSelect>
            </div>
          </div>

          {/* Priority + Due Date */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={labelStyle}>Priority</label>
              <FSelect name="priority" value={formData.priority} onChange={handleChange}>
                <option value="low">🟢  Low</option>
                <option value="medium">🟡  Medium</option>
                <option value="high">🔴  High</option>
              </FSelect>
            </div>
            <div>
              <label style={labelStyle}>Due Date</label>
              <FField
                type="date" name="dueDate"
                value={formData.dueDate} onChange={handleChange}
              />
            </div>
          </div>

          {/* Footer */}
          <div style={{
            display: 'flex', justifyContent: 'flex-end', gap: 10,
            paddingTop: 8, borderTop: '1px solid #f3f4f6', marginTop: 2,
          }}>
            <button
              type="button" onClick={onClose}
              style={{
                padding: '9px 18px', borderRadius: 8,
                border: '1px solid #e5e7eb', background: 'white',
                fontSize: 13.5, fontWeight: 500, color: '#374151',
                cursor: 'pointer', fontFamily: "'Inter',sans-serif",
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
              onMouseLeave={e => e.currentTarget.style.background = 'white'}
            >
              Cancel
            </button>
            <button
              type="submit" disabled={loading}
              style={{
                padding: '9px 22px', borderRadius: 8,
                background: loading ? '#1a4a3a' : '#0d2b25',
                border: 'none', color: 'white',
                fontSize: 13.5, fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: "'Inter',sans-serif",
                display: 'flex', alignItems: 'center', gap: 7,
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#123528'; }}
              onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#0d2b25'; }}
            >
              {loading ? (
                <>
                  <svg style={{ animation: 'spin 1s linear infinite', width: 14, height: 14 }} viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  Saving…
                </>
              ) : (
                initialData ? 'Update Task →' : 'Create Task →'
              )}
            </button>
          </div>
        </form>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default TaskForm;