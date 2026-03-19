import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { FaEdit, FaTrash, FaCheck } from 'react-icons/fa';
import './TaskList.css';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('/tasks');
      console.log('Tasks:', res.data);
      // Add completed field if not present
      const tasksWithCompleted = res.data.map(task => ({
        ...task,
        completed: task.completed || false
      }));
      setTasks(tasksWithCompleted);
      setError('');
    } catch (err) {
      setError('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (taskId) => {
    setDeleteLoading(taskId);
    try {
      await axios.delete(`/tasks/${taskId}`);
      setTasks(tasks.filter(task => task._id !== taskId));
    } catch (err) {
      console.error('Delete error:', err);
      setError('Failed to delete task');
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const updatedTask = { ...task, completed: !task.completed };
      await axios.put(`/tasks/${task._id}`, { completed: !task.completed });
      setTasks(tasks.map(t => t._id === task._id ? updatedTask : t));
    } catch (err) {
      console.error('Update error:', err);
      setError('Failed to update task');
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setEditText(task.title);
  };

  const handleUpdate = async (taskId) => {
    if (!editText.trim()) return;
    
    try {
      await axios.put(`/tasks/${taskId}`, { title: editText });
      setTasks(tasks.map(task => 
        task._id === taskId ? { ...task, title: editText } : task
      ));
      setEditingId(null);
    } catch (err) {
      console.error('Update error:', err);
      setError('Failed to update task');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  if (loading) return <div className="loading">Loading tasks...</div>;

  return (
    <div className="task-list-container">
      <h2 className="section-title">Create your task here...</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks yet. Add your first task above!</p>
      ) : (
        <ul className="task-items">
          {tasks.map(task => (
            <li key={task._id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <div className="task-content">
                <button 
                  className="checkbox-btn"
                  onClick={() => handleToggleComplete(task)}
                >
                  {task.completed ? <FaCheck className="checked" /> : <span className="unchecked"></span>}
                </button>
                
                {editingId === task._id ? (
                  <div className="edit-mode">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="edit-input"
                      autoFocus
                    />
                    <div className="edit-actions">
                      <button onClick={() => handleUpdate(task._id)} className="save-btn">Save</button>
                      <button onClick={handleCancelEdit} className="cancel-btn">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <span className="task-text">{task.title}</span>
                    <div className="task-actions">
                      <button 
                        onClick={() => handleEdit(task)}
                        className="icon-btn edit-btn"
                        title="Edit task"
                      >
                        <FaEdit />
                      </button>
                      <button 
                        onClick={() => handleDelete(task._id)}
                        className="icon-btn delete-btn"
                        disabled={deleteLoading === task._id}
                        title="Delete task"
                      >
                        {deleteLoading === task._id ? '...' : <FaTrash />}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;