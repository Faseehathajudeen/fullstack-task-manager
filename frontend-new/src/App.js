

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = '/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = async () => {
    if (!title.trim()) return;

    try {
      const res = await axios.post(API_URL, {
        title: title.trim()
      });

      setTasks([...tasks, res.data]);
      setTitle('');
    } catch (err) {
      console.error('Error adding task:', err);
      alert('Could not add task. Please try again.');
    }
  };

  // Toggle task completion
  const toggleTask = async (id) => {
    try {
      const res = await axios.put(`${API_URL}/${id}/toggle`);

      setTasks(tasks.map(task =>
        task._id === id ? res.data : task
      ));
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);

      setTasks(tasks.filter(task => task._id !== id));
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  // Progress calculation
  const completedCount = tasks.filter(
    task => task.completed
  ).length;

  const totalTasks = tasks.length;

  const percentage = totalTasks === 0
    ? 0
    : Math.round((completedCount / totalTasks) * 100);

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (filter === 'todo') return !task.completed;
    if (filter === 'done') return task.completed;
    return true;
  });

  return (
    <div className="app">
      <div className="task-card">

        <div className="header">
          <div>
            <p className="hello">Hello, Faseeha ☀️</p>
            <h1>My Task Manager</h1>
            <p className="subtitle">
              Make today productive!
            </p>
          </div>

          <div
            className="progress-circle"
            style={{
              background: `conic-gradient(#e85caa ${percentage * 3.6}deg, #f1d3e9 0deg)`
            }}
          >
            <div className="circle-inner">
              {percentage}%
            </div>
          </div>
        </div>

        <div className="progress-section">
          <div className="progress-info">
            <span>Your Progress</span>
            <strong>{percentage}%</strong>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className="progress-text">
            {completedCount} of {totalTasks} tasks completed
          </p>
        </div>

        <div className="input-section">
          <input
            type="text"
            placeholder="Add a new task..."
            value={title}
            onChange={e => setTitle(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
          />

          <button className="add-btn" onClick={addTask}>
            + Add
          </button>
        </div>

        <div className="filters">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All
          </button>

          <button
            className={filter === 'todo' ? 'active' : ''}
            onClick={() => setFilter('todo')}
          >
            To Do
          </button>

          <button
            className={filter === 'done' ? 'active' : ''}
            onClick={() => setFilter('done')}
          >
            Done
          </button>
        </div>

        <div className="task-list">
          {loading ? (
            <p className="empty">Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="empty">
              No tasks here. Add one! 🌷
            </p>
          ) : (
            filteredTasks.map(task => (
              <div className="task-item" key={task._id}>
                <div className="task-left">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task._id)}
                  />

                  <span className={task.completed ? 'completed' : ''}>
                    {task.title}
                  </span>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task._id)}
                  aria-label="Delete task"
                >
                  🗑
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default App;
