import React, { useState, useEffect } from 'react';
import { Sun, Moon, Plus, Minus, RotateCcw } from 'lucide-react';
import viteLogo from './assets/vite.svg';
import reactLogo from './assets/react.svg';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="main-wrapper">
      {/* Top right theme toggle */}
      <header className="header-actions">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          <span>{theme === 'dark' ? 'Light' : 'Dark'} Mode</span>
        </button>
      </header>

      {/* Centered content */}
      <main className="center-container">
        {/* Official Logos */}
        <div className="logos-wrapper">
          <a href="https://vite.dev" target="_blank" rel="noreferrer" title="Vite Documentation">
            <img src={viteLogo} className="logo vite" alt="Vite logo" />
          </a>
          <span className="plus-sign">+</span>
          <a href="https://react.dev" target="_blank" rel="noreferrer" title="React Documentation">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>

        <h1 className="title">Vite + React</h1>

        {/* Counter Card */}
        <div className="counter-card">
          <div className="counter-display">
            <span className="count-value">{count}</span>
          </div>

          <div className="counter-controls">
            <button
              className="counter-btn dec"
              onClick={() => setCount(prev => prev - 1)}
              aria-label="Decrement count"
              title="Decrement"
            >
              <Minus size={20} />
            </button>

            <button
              className="counter-btn reset"
              onClick={() => setCount(0)}
              aria-label="Reset count"
              title="Reset"
            >
              <RotateCcw size={18} />
            </button>

            <button
              className="counter-btn inc"
              onClick={() => setCount(prev => prev + 1)}
              aria-label="Increment count"
              title="Increment"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

