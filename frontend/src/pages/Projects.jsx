// pages/Projects.jsx
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Plus, FolderKanban } from 'lucide-react';
import ProjectCard from '../components/projects/ProjectCard';
import ProjectForm from '../components/projects/ProjectForm';
import Loader from '../components/common/Loader';
import projectService from '../services/projectService';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await projectService.getProjects();
      if (response.success) setProjects(response.data);
    } catch { toast.error('Failed to load projects'); }
    finally  { setLoading(false); }
  };

  const handleCreateProject = async (projectData) => {
    const response = await projectService.createProject(projectData);
    if (response.success) {
      toast.success('Project created!');
      setProjects([response.data, ...projects]);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Delete this project?')) return;
    const response = await projectService.deleteProject(projectId);
    if (response.success) {
      toast.success('Project deleted!');
      setProjects(projects.filter(p => p._id !== projectId));
    }
  };

  if (loading) return <Loader />;

  return (
    <div style={{ padding: '32px 0', display: 'flex', flexDirection: 'column', gap: 24 }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 24, fontWeight: 600, color: '#0d2b25',
            margin: 0, display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <FolderKanban size={22} color="#0d2b25" />
            Projects
          </h1>
          <p style={{ fontSize: 13, color: '#6b7280', margin: '4px 0 0' }}>
            {projects.length} project{projects.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: '#0d2b25', color: 'white',
            border: 'none', borderRadius: 8,
            padding: '9px 18px', fontSize: 13.5, fontWeight: 500,
            cursor: 'pointer',
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#123528'}
          onMouseLeave={e => e.currentTarget.style.background = '#0d2b25'}
        >
          <Plus size={15} /> New Project
        </button>
      </div>

      {/* Grid */}
      {projects.length === 0 ? (
        <div style={{
          background: 'white', border: '1px solid #e5e7eb',
          borderRadius: 12, padding: '60px 24px', textAlign: 'center',
        }}>
          <FolderKanban size={40} color="#d1d5db" style={{ margin: '0 auto 12px' }} />
          <h3 style={{ fontSize: 16, fontWeight: 600, color: '#0d2b25', margin: '0 0 6px' }}>No projects yet</h3>
          <p style={{ fontSize: 13.5, color: '#9ca3af', margin: '0 0 20px' }}>Create your first project to get started</p>
          <button
            onClick={() => setShowForm(true)}
            style={{
              background: '#0d2b25', color: 'white', border: 'none',
              borderRadius: 8, padding: '8px 20px', fontSize: 13.5,
              fontWeight: 500, cursor: 'pointer',
            }}
          >
            Create Project
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {projects.map(project => (
            <ProjectCard key={project._id} project={project} onDelete={handleDeleteProject} />
          ))}
        </div>
      )}

      <ProjectForm
        isOpen={showForm} onClose={() => setShowForm(false)}
        onSubmit={handleCreateProject}
      />
    </div>
  );
};

export default Projects;