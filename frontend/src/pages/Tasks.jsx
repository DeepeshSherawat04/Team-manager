// pages/Tasks.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Plus, CheckSquare } from 'lucide-react';
import TaskFilter from '../components/tasks/TaskFilter';
import TaskList from '../components/tasks/TaskList';
import TaskForm from '../components/tasks/TaskForm';
import taskService from '../services/taskService';
import projectService from '../services/projectService';
import api from '../services/api';

const Tasks = () => {
  const [searchParams] = useSearchParams();
  const projectFilterParam = searchParams.get('project');

  const [tasks, setTasks]       = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [statusFilter,   setStatusFilter]   = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [searchQuery,    setSearchQuery]    = useState('');
  const [projectFilter,  setProjectFilter]  = useState(projectFilterParam || 'all');

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [tasksRes, projectsRes, usersRes] = await Promise.all([
        taskService.getTasks(),
        projectService.getProjects(),
        api.get('/users'),
      ]);
      if (tasksRes.success)      setTasks(tasksRes.data);
      if (projectsRes.success)   setProjects(projectsRes.data);
      if (usersRes.data.success) setUsers(usersRes.data.data);
    } catch { toast.error('Failed to load tasks'); }
    finally  { setLoading(false); }
  };

  const handleCreateTask = async (taskData) => {
    const response = await taskService.createTask(taskData);
    if (response.success) {
      toast.success('Task created!');
      setTasks([response.data, ...tasks]);
    }
  };

  const handleUpdateTask = async (taskId, updateData) => {
    const response = await taskService.updateTask(taskId, updateData);
    if (response.success) {
      toast.success('Task updated!');
      setTasks(tasks.map(t => t._id === taskId ? response.data : t));
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Delete this task?')) return;
    const response = await taskService.deleteTask(taskId);
    if (response.success) {
      toast.success('Task deleted!');
      setTasks(tasks.filter(t => t._id !== taskId));
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (statusFilter   !== 'all' && task.status       !== statusFilter)   return false;
    if (priorityFilter !== 'all' && task.priority     !== priorityFilter) return false;
    if (projectFilter  !== 'all' && task.project?._id !== projectFilter)  return false;
    if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ padding: '32px 0', display: 'flex', flexDirection: 'column', gap: 24 }}>

      {/* ── Page header ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 26, fontWeight: 600, color: '#0d2b25',
            margin: 0, display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <CheckSquare size={22} color="#0d2b25" strokeWidth={2} />
            Tasks
          </h1>
          <p style={{ fontSize: 13, color: '#6b7280', margin: '5px 0 0', fontFamily: "'Inter',sans-serif" }}>
            {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''} across all projects
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          style={{
            display: 'flex', alignItems: 'center', gap: 7,
            background: '#0d2b25', color: 'white',
            border: 'none', borderRadius: 9,
            padding: '10px 20px', fontSize: 13.5, fontWeight: 600,
            cursor: 'pointer', fontFamily: "'Inter',sans-serif",
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#123528'}
          onMouseLeave={e => e.currentTarget.style.background = '#0d2b25'}
        >
          <Plus size={15} strokeWidth={2.5} /> New Task
        </button>
      </div>

      {/* ── Filters ── */}
      <TaskFilter
        statusFilter={statusFilter}   onStatusChange={setStatusFilter}
        priorityFilter={priorityFilter} onPriorityChange={setPriorityFilter}
        searchQuery={searchQuery}       onSearchChange={setSearchQuery}
        projectFilter={projectFilter}   onProjectChange={setProjectFilter}
        projects={projects}
      />

      {/* ── Kanban board ── */}
      <TaskList
        tasks={filteredTasks}
        onUpdate={handleUpdateTask}
        onDelete={handleDeleteTask}
        loading={loading}
      />

      <TaskForm
        isOpen={showForm} onClose={() => setShowForm(false)}
        onSubmit={handleCreateTask} projects={projects} users={users}
      />
    </div>
  );
};

export default Tasks;