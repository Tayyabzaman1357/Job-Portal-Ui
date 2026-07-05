import React from 'react';

export default function Button({ children, variant = 'primary', onClick, className = '' }) {
  const baseStyles = "px-5 py-2.5 rounded-2xl font-semibold tracking-wide text-xs transition-all duration-300 transform active:scale-95";
  const variants = {
    primary: "bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 hover:from-pink-600 hover:to-cyan-600 text-white shadow-[0_4px_20px_rgba(236,72,153,0.3)]",
    secondary: "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/30",
    outline: "border border-white/20 hover:border-white/40 text-gray-200 hover:bg-white/5"
  };

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
}