import React from 'react';
import Button from '../components/Button';

export default function LandingPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 flex flex-col justify-between p-6">
      <header className="flex justify-between items-center max-w-6xl w-full mx-auto py-4">
        <div className="text-2xl font-black tracking-tight text-blue-600">AXORVIAN<span className="text-gray-900">.jobs</span></div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => onNavigate('login')}>Login</Button>
          <Button variant="primary" onClick={() => onNavigate('dashboard')}>Explore</Button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto text-center my-auto flex flex-col items-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-950 tracking-tight leading-tight mb-6">
          Connecting Elite Talent with <span className="text-blue-600">Next-Gen</span> Roles.
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mb-8 leading-relaxed">
          Axorvian Portal streamlines hiring with real-time tracking, intuitive UI components, and fluid responsive flows.
        </p>
        <div className="flex gap-4">
          <Button variant="primary" className="px-8 py-3 text-base" onClick={() => onNavigate('dashboard')}>
            Find Your Next Role
          </Button>
        </div>
      </main>

      <footer className="text-center text-xs text-gray-400 font-medium py-4">
        © 2026 Axorvian Internship Program. Designed for Task 1.
      </footer>
    </div>
  );
}