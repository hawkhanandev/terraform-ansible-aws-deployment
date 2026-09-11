import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle2, RefreshCw, Cpu, Layers, Sliders, Palette } from 'lucide-react';

export default function InteractiveDemo() {
  const [count, setCount] = useState(0);
  const [accentColor, setAccentColor] = useState('#6366f1');
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Configure Vite build optimization', completed: true },
    { id: 2, text: 'Build modular React SPA components', completed: true },
    { id: 3, text: 'Test ultra-fast HMR reactivity', completed: false }
  ]);
  const [newTaskText, setNewTaskText] = useState('');

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTaskText, completed: false }]);
    setNewTaskText('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <section id="demo" className="demo-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Interactive Sandbox</span>
          <h2 className="section-title">Experience Live <span className="text-gradient">React State Reactivity</span></h2>
          <p className="section-description">
            Interact with the state widgets below to test real-time re-rendering, state persistence, and dynamic reactive UI bindings.
          </p>
        </div>

        <div className="demo-grid">
          {/* Card 1: State Counter Widget */}
          <div className="glass-card demo-card">
            <div className="card-header">
              <div className="card-icon"><Cpu size={20} /></div>
              <div>
                <h3>Reactive Counter</h3>
                <p>Pure React useState Hook</p>
              </div>
            </div>
            <div className="card-body counter-body">
              <div className="counter-display" style={{ borderColor: accentColor }}>
                <span className="counter-value">{count}</span>
              </div>
              <div className="counter-controls">
                <button className="btn btn-secondary" onClick={() => setCount(count - 1)}>-</button>
                <button className="btn btn-secondary" onClick={() => setCount(0)}><RefreshCw size={16} /></button>
                <button className="btn btn-primary" onClick={() => setCount(count + 1)}>+</button>
              </div>
            </div>
          </div>

          {/* Card 2: Dynamic Task List Widget */}
          <div className="glass-card demo-card col-span-2">
            <div className="card-header">
              <div className="card-icon"><Layers size={20} /></div>
              <div>
                <h3>Task Manager Showcase</h3>
                <p>Real-time list mutations & state toggles</p>
              </div>
            </div>
            <div className="card-body">
              <form onSubmit={handleAddTask} className="task-form">
                <input 
                  type="text" 
                  placeholder="Add a new task..." 
                  value={newTaskText} 
                  onChange={(e) => setNewTaskText(e.target.value)} 
                  className="task-input"
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  <Plus size={16} />
                  <span>Add Task</span>
                </button>
              </form>

              <div className="task-list">
                {tasks.map(task => (
                  <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                    <button className="task-toggle" onClick={() => toggleTask(task.id)}>
                      <CheckCircle2 size={18} className={task.completed ? 'text-emerald' : 'text-muted'} />
                    </button>
                    <span className="task-text">{task.text}</span>
                    <button className="task-delete" onClick={() => deleteTask(task.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
