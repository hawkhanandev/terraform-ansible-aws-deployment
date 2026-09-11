import React from 'react';
import { Zap, ShieldCheck, Box, Flame, Code, Sparkles } from 'lucide-react';

const features = [
  {
    icon: <Zap size={24} className="feature-icon-indigo" />,
    title: 'Instant HMR Speed',
    description: 'Vite leverages native ES modules in development for instant startup and lightning-fast Hot Module Replacement (HMR).'
  },
  {
    icon: <Sparkles size={24} className="feature-icon-violet" />,
    title: 'React 19 Architecture',
    description: 'Pre-configured with modern React features, clean component structure, and optimized functional hooks.'
  },
  {
    icon: <Box size={24} className="feature-icon-pink" />,
    title: 'Modular Layout System',
    description: 'Built-in design tokens, glassmorphism UI utilities, dark/light theme switching, and responsive layouts.'
  },
  {
    icon: <ShieldCheck size={24} className="feature-icon-emerald" />,
    title: 'Clean Code Standards',
    description: 'Includes ESLint configuration, explicit asset bundling, and clean component separation out-of-the-box.'
  },
  {
    icon: <Flame size={24} className="feature-icon-cyan" />,
    title: 'Zero-Config Bundling',
    description: 'Rollup-powered production builds with automatic code-splitting, tree-shaking, and minification.'
  },
  {
    icon: <Code size={24} className="feature-icon-amber" />,
    title: 'Developer Experience First',
    description: 'Designed with clean folder structure, intuitive styling tokens, and zero boilerplate clutter.'
  }
];

export default function FeatureGrid() {
  return (
    <section id="features" className="features-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Core Architecture</span>
          <h2 className="section-title">Everything You Need for <span className="text-gradient">Modern Web Apps</span></h2>
          <p className="section-description">
            A production-ready single page application template equipped with modern tooling and design standards.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, idx) => (
            <div key={idx} className="glass-card feature-card">
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
