import React from 'react';
import Button from '../components/Button';
import InputField from '../components/InputField';

// 1. Splash Screen Component
export function SplashScreen({ onNavigate }) {
  React.useEffect(() => {
    const timer = setTimeout(() => onNavigate('landing'), 2000);
    return () => clearTimeout(timer);
  }, [onNavigate]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#020208]">
      <div className="text-4xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 animate-pulse">
        AXORVIAN
      </div>
      <p className="text-xs text-gray-500 tracking-widest mt-2 uppercase font-semibold">Recruitment Ecosystem</p>
    </div>
  );
}

// 2. Forgot Password Screen
export function ForgotPassword({ onNavigate }) {
  return (
    <div className="min-h-screen flex justify-center items-center px-4">
      <div className="glass-panel p-8 rounded-3xl w-full max-w-md bg-black/40 border border-white/10">
        <h2 className="text-xl font-bold text-white mb-2">Account Recovery</h2>
        <p className="text-xs text-gray-400 mb-6">Enter your email link to request recovery password tokens.</p>
        <InputField label="Registered Email" placeholder="name@company.com" />
        <div className="flex flex-col gap-2 mt-6">
          <Button variant="primary" onClick={() => alert('Recovery token dispatched!')}>Send Reset Link</Button>
          <Button variant="outline" onClick={() => onNavigate('login')}>Back to Sign In</Button>
        </div>
      </div>
    </div>
  );
}

// 3. Notifications Screen
export function Notifications({ onNavigate }) {
  const systemAlerts = [
    { id: 1, type: 'System', text: 'Your application for Frontend Developer was opened by Axorvian Tech.', time: '2 hrs ago' },
    { id: 2, type: 'Match', text: 'New opening matches your profile: AI Automation Engineer at NeuralCraft.', time: '1 day ago' }
  ];

  return (
    <div className="min-h-screen py-10 px-6">
      <div className="max-w-xl mx-auto glass-panel p-6 rounded-3xl bg-black/40 border border-white/10">
        <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
          <h2 className="text-lg font-bold text-white">System Logs & Alerts</h2>
          <Button variant="outline" className="text-[10px]" onClick={() => onNavigate('dashboard')}>Close</Button>
        </div>
        <div className="space-y-3">
          {systemAlerts.map(alert => (
            <div key={alert.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-1">
              <div className="flex justify-between text-[10px] font-bold text-cyan-400 uppercase">
                <span>⚡ {alert.type}</span>
                <span className="text-gray-500">{alert.time}</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed mt-1">{alert.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}