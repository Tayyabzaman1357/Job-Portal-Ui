import React, { useState } from 'react';
import InputField from '../components/InputField';
import Button from '../components/Button';

export default function Auth({ onNavigate, setUser }) {
  const [isLogin, setIsLogin] = useState(false); // Defaulting to Signup view
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    
    // User object generate karke state me set kar rahe hain
    setUser({
      name: isLogin ? 'Tayyab Zaman' : (name || 'New User'),
      email: email
    });
    
    onNavigate('dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4">
      <div className="glass-panel p-8 rounded-3xl w-full max-w-md bg-black/40 backdrop-blur-md border border-white/10">
        
        <div className="text-center mb-8">
          <div className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400 mb-2">AXORVIAN</div>
          <h2 className="text-2xl font-bold text-white">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <InputField 
              label="Full Name" 
              placeholder="John Doe" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
            />
          )}
          <InputField 
            label="Email Address" 
            type="email" 
            placeholder="name@company.com" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
          <InputField label="Password" type="password" placeholder="••••••••" />
          
          <Button variant="primary" className="w-full py-3 mt-4">
            {isLogin ? 'Sign In' : 'Register & Explore'}
          </Button>
        </form>

        <div className="text-center mt-6 pt-6 border-t border-white/5 text-xs text-gray-400">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => setIsLogin(!isLogin)} className="font-semibold text-cyan-400 hover:underline">
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </div>

      </div>
    </div>
  );
}