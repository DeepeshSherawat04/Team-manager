// components/projects/ProjectForm.jsx
import React, { useState, useEffect } from 'react';
import { FolderKanban } from 'lucide-react';
import Modal from '../common/Modal';

const BRAND = '#162c24';

const ProjectForm = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [loading, setLoading] = useState(false);

  // Reset / populate when modal opens or initialData changes
  useEffect(() => {
    setFormData({
      name: initialData?.name || '',
      description: initialData?.description || '',
    });
  }, [initialData, isOpen]);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    setLoading(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (err) {
      console.error('ProjectForm submit error:', err);
    } finally {
      setLoading(false);
    }
  };

  const isEditing = Boolean(initialData);

  const inputStyle = {
    width: '100%',
    padding: '9px 12px',
    border: '1px solid #d1d5db',
    borderRadius: 8,
    fontSize: 14,
    color: '#111827',
    outline: 'none',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    transition: 'border-color 0.15s, box-shadow 0.15s',
  };

  const labelStyle = {
    display: 'block',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.07em',
    textTransform: 'uppercase',
    color: '#6b7280',
    marginBottom: 6,
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Project' : 'Create a project'}
      subtitle={isEditing ? 'EDIT PROJECT' : 'NEW PROJECT'}
      icon={<FolderKanban size={16} color="#86efac" />}
    >
      <form onSubmit={handleSubmit}>
        {/* Project Name */}
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>
            Project Name <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Website Redesign"
            required
            style={inputStyle}
            onFocus={e => {
              e.target.style.borderColor = BRAND;
              e.target.style.boxShadow = `0 0 0 3px rgba(22,44,36,0.1)`;
            }}
            onBlur={e => {
              e.target.style.borderColor = '#d1d5db';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        {/* Description */}
        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="What is this project about?"
            rows={3}
            style={{ ...inputStyle, resize: 'none', lineHeight: 1.5 }}
            onFocus={e => {
              e.target.style.borderColor = BRAND;
              e.target.style.boxShadow = `0 0 0 3px rgba(22,44,36,0.1)`;
            }}
            onBlur={e => {
              e.target.style.borderColor = '#d1d5db';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '9px 18px',
              border: '1px solid #d1d5db',
              borderRadius: 8,
              background: '#fff',
              color: '#374151',
              fontSize: 14,
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '9px 20px',
              border: 'none',
              borderRadius: 8,
              background: loading ? '#4a7a68' : BRAND,
              color: '#fff',
              fontSize: 14,
              fontWeight: 500,
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'inherit',
              transition: 'background 0.15s',
            }}
          >
            {loading
              ? isEditing ? 'Saving…' : 'Creating…'
              : isEditing ? 'Save Changes →' : 'Create Project →'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ProjectForm;