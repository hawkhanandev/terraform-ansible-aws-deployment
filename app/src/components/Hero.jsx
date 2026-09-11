import React, { useState } from 'react';
import { ArrowRight, Copy, Check, Sparkles, Terminal, Code2 } from 'lucide-react';

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const commandText = "npx create-vite react-vite-app --template react";

  const handleCopy = () => {
    navigator.clipboard.writeText(commandText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="overview" className="hero-section">
      <div className="container hero-container">
        {/* Pill Badge */}
        <div className="hero-badge">
          <Sparkles className="badge-icon" size={16} />
          <span>Next-Gen Production Template</span>
          <span className="badge-dot"></span>
          <span className="badge-highlight">React 19 + Vite 6</span>
        </div>

        {/* Hero Title & Subtitle */}
        <h1 className="hero-title">
          Build High-Performance <br />
          <span className="text-gradient">Single Page Applications</span>
        </h1>
        
        <p className="hero-subtitle">
          Engineered for lightning-fast HMR, crystal-clear modular architecture, and instant development startup. Built with pure modern CSS, glassmorphic UI tokens, and interactive state patterns.
        </p>

        {/* Action Buttons */}
        <div className="hero-actions">
          <a href="#demo" className="btn btn-primary">
            <span>Explore Live Demo</span>
            <ArrowRight size={18} />
          </a>
          <a href="#features" className="btn btn-secondary">
            <Code2 size={18} />
            <span>Architecture Guide</span>
          </a>
        </div>

        {/* Terminal / Command Preview */}
        <div className="hero-command-card glass-card">
          <div className="command-header">
            <div className="command-dots">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <div className="command-title">
              <Terminal size={14} />
              <span>bash — quickstart</span>
            </div>
          </div>
          <div className="command-body">
            <span className="prompt">$</span>
            <code className="command-text">{commandText}</code>
            <button 
              className="copy-btn" 
              onClick={handleCopy} 
              title="Copy to clipboard"
            >
              {copied ? <Check size={16} className="text-emerald" /> : <Copy size={16} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
