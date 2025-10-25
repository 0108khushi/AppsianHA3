import React, { useState } from 'react';
import './TaskInput.css';

interface Task {
  id: string;
  title: string;
  estimatedHours: string;
  dueDate: string;
  dependencies: string[];
}

interface TaskInputProps {
  onSchedule: (tasks: Task[]) => void;
  loading: boolean;
}

const TaskInput: React.FC<TaskInputProps> = ({ onSchedule, loading }) => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: '', estimatedHours: '', dueDate: '', dependencies: [] },
  ]);

  const addTask = () => {
    setTasks([
      ...tasks,
      { id: Date.now().toString(), title: '', estimatedHours: '', dueDate: '', dependencies: [] },
    ]);
  };

  const removeTask = (id: string) => {
    if (tasks.length > 1) {
      setTasks(tasks.filter((t) => t.id !== id));
    }
  };

  const updateTask = (id: string, field: keyof Task, value: any) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, [field]: value } : t))
    );
  };

  const toggleDependency = (taskId: string, depTitle: string) => {
    setTasks(
      tasks.map((t) => {
        if (t.id === taskId) {
          const deps = t.dependencies.includes(depTitle)
            ? t.dependencies.filter((d) => d !== depTitle)
            : [...t.dependencies, depTitle];
          return { ...t, dependencies: deps };
        }
        return t;
      })
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSchedule(tasks);
  };

  return (
    <div className="task-input-container">
      <h2>📋 Add Your Tasks</h2>
      <form onSubmit={handleSubmit}>
        {tasks.map((task, index) => (
          <div key={task.id} className="task-card">
            <div className="task-header">
              <h3>Task {index + 1}</h3>
              {tasks.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeTask(task.id)}
                  className="remove-btn"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="form-group">
              <label>Task Title *</label>
              <input
                type="text"
                value={task.title}
                onChange={(e) => updateTask(task.id, 'title', e.target.value)}
                placeholder="e.g., Design API"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Estimated Hours *</label>
                <input
                  type="number"
                  value={task.estimatedHours}
                  onChange={(e) => updateTask(task.id, 'estimatedHours', e.target.value)}
                  placeholder="5"
                  min="1"
                  required
                />
              </div>

              <div className="form-group">
                <label>Due Date</label>
                <input
                  type="date"
                  value={task.dueDate}
                  onChange={(e) => updateTask(task.id, 'dueDate', e.target.value)}
                />
              </div>
            </div>

            {index > 0 && (
              <div className="form-group">
                <label>Dependencies (optional)</label>
                <div className="dependencies-list">
                  {tasks.slice(0, index).map((prevTask) => (
                    <label key={prevTask.id} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={task.dependencies.includes(prevTask.title)}
                        onChange={() => toggleDependency(task.id, prevTask.title)}
                        disabled={!prevTask.title}
                      />
                      <span>{prevTask.title || `Task ${tasks.indexOf(prevTask) + 1}`}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        <div className="button-group">
          <button type="button" onClick={addTask} className="add-task-btn">
            + Add Another Task
          </button>
          <button type="submit" disabled={loading} className="schedule-btn">
            {loading ? 'Scheduling...' : '🚀 Generate Schedule'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskInput;
