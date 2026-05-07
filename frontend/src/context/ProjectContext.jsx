import React, { createContext, useContext, useState, useCallback } from 'react';
import projectService from '../services/projectService';

const ProjectContext = createContext(null);

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await projectService.getProjects();
      if (response.success) {
        setProjects(response.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProjectById = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      const response = await projectService.getProjectById(id);
      if (response.success) {
        setCurrentProject(response.data);
        return response.data;
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const addProject = useCallback(async (projectData) => {
    try {
      setLoading(true);
      const response = await projectService.createProject(projectData);
      if (response.success) {
        setProjects(prev => [response.data, ...prev]);
        return response.data;
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProject = useCallback(async (id, projectData) => {
    try {
      setLoading(true);
      const response = await projectService.updateProject(id, projectData);
      if (response.success) {
        setProjects(prev => prev.map(p => p._id === id ? response.data : p));
        if (currentProject?._id === id) {
          setCurrentProject(response.data);
        }
        return response.data;
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentProject]);

  const removeProject = useCallback(async (id) => {
    try {
      setLoading(true);
      await projectService.deleteProject(id);
      setProjects(prev => prev.filter(p => p._id !== id));
      if (currentProject?._id === id) {
        setCurrentProject(null);
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentProject]);

  const value = {
    projects,
    currentProject,
    loading,
    error,
    fetchProjects,
    fetchProjectById,
    addProject,
    updateProject,
    removeProject,
    setCurrentProject
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};