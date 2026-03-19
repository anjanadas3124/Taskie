import React, { useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import './Dashboard.css';

const Dashboard = ({ onLogout }) => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTaskCreated = () => {
    // Increment key to force TaskList to re-fetch
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Task Dashboard</h1>
        <button onClick={onLogout} className="logout-button">
          Logout
        </button>
      </div>
      
      <div className="dashboard-content">
        <TaskForm onTaskCreated={handleTaskCreated} />
        {/* Add key to force refresh when task is created */}
        <TaskList key={refreshKey} />
      </div>
    </div>
  );
};

export default Dashboard;