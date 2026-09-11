import React from 'react';
import { Zap, Heart, CheckCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="navbar-logo">
            <div className="logo-icon-wrapper">
              <Zap className="logo-icon" size={18} />
            </div>
            <span className="logo-text">Vite<span className="text-gradient">React</span></span>
          </div>
          <p className="footer-tagline">
            Production-ready React + Vite Single Page Application Starter Template.
          </p>
        </div>

        <div className="footer-status">
          <div className="status-badge">
            <span className="status-dot"></span>
            <span>All Systems Operational</span>
          </div>
          <p className="footer-copyright">
            © {new Date().getFullYear()} React + Vite SPA Template. Built for high performance.
          </p>
        </div>
      </div>
    </footer>
  );
}
