import React, { useState } from 'react';
import axios from '../api/axios';
import './TaskForm.css';

const TaskForm = ({ onTaskCreated }) => {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    setError('');

    try {
      const res = await axios.post('/tasks', { 
        title: title.trim(),
        completed: false
      });
      
      console.log('Created task:', res.data);
      setTitle('');
      
      if (onTaskCreated) {
        onTaskCreated(res.data);
      }
      
    } catch (err) {
      console.error('Create error:', err);
      setError('Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      {error && <div className="error-message">{error}</div>}
      <div className="task-input-group">
        <input
          type="text"
          placeholder="Create your task here..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading}
          className="task-input-field"
        />
        <button type="submit" className="add-task-btn" disabled={loading || !title.trim()}>
          {loading ? 'Adding...' : 'add'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;