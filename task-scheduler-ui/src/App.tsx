import React, { useState } from 'react';
import TaskInput from './components/TaskInput';
import ScheduleDisplay from './components/ScheduleDisplay';
import { schedulerService } from './services/schedulerService';
import { TaskScheduleInfo } from './types';
import './App.css';

function App() {
  const [schedule, setSchedule] = useState<TaskScheduleInfo[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSchedule = async (tasks: any[]) => {
    setError('');
    setLoading(true);

    try {
      const taskInputs = tasks.map((t) => ({
        title: t.title,
        estimatedHours: parseInt(t.estimatedHours),
        dueDate: t.dueDate || null,
        dependencies: t.dependencies,
      }));

      const result = await schedulerService.scheduleProject('demo-project', taskInputs);

      if (result.error) {
        setError(result.error);
      } else {
        setSchedule(result.schedule);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate schedule');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSchedule(null);
    setError('');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🤖 AI-Powered Task Scheduler</h1>
        <p>Automatically plan your work with intelligent dependency resolution</p>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-banner">
            <span>⚠️ {error}</span>
            <button onClick={() => setError('')}>✕</button>
          </div>
        )}

        {!schedule ? (
          <TaskInput onSchedule={handleSchedule} loading={loading} />
        ) : (
          <ScheduleDisplay schedule={schedule} onReset={handleReset} />
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by Topological Sort Algorithm • Assignment 4</p>
      </footer>
    </div>
  );
}

export default App;
