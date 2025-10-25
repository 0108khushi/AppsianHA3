import React from 'react';
import { TaskScheduleInfo } from '../types';
import './ScheduleDisplay.css';

interface ScheduleDisplayProps {
  schedule: TaskScheduleInfo[];
  onReset: () => void;
}

const ScheduleDisplay: React.FC<ScheduleDisplayProps> = ({ schedule, onReset }) => {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'No deadline';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getTotalHours = () => {
    return schedule.reduce((sum, task) => sum + task.estimatedHours, 0);
  };

  const getTotalDays = () => {
    return Math.ceil(getTotalHours() / 8);
  };

  return (
    <div className="schedule-display">
      <div className="schedule-header">
        <h2>✨ Your Optimized Schedule</h2>
        <button onClick={onReset} className="reset-btn">
          🔄 Create New Schedule
        </button>
      </div>

      <div className="schedule-summary">
        <div className="summary-card">
          <div className="summary-icon">📊</div>
          <div className="summary-content">
            <div className="summary-value">{schedule.length}</div>
            <div className="summary-label">Total Tasks</div>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-icon">⏱️</div>
          <div className="summary-content">
            <div className="summary-value">{getTotalHours()}h</div>
            <div className="summary-label">Estimated Hours</div>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-icon">📅</div>
          <div className="summary-content">
            <div className="summary-value">{getTotalDays()}</div>
            <div className="summary-label">Working Days</div>
          </div>
        </div>
      </div>

      <div className="timeline">
        <h3>📈 Recommended Order</h3>
        {schedule.map((task, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-marker">
              <div className="timeline-number">{task.order}</div>
            </div>
            <div className="timeline-content">
              <h4>{task.title}</h4>
              <div className="task-meta">
                <span className="task-hours">⏱️ {task.estimatedHours} hours</span>
                <span className="task-date">📅 Due: {formatDate(task.dueDate)}</span>
                {task.suggestedStartDate && (
                  <span className="task-start">
                    🚀 Start: {formatDate(task.suggestedStartDate)}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScheduleDisplay;
