import React from 'react';

export default function InputField({ label, type = 'text', placeholder, value, onChange }) {
  return (
    <div className="mb-4">
      {label && <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-sm bg-gray-50/50"
      />
    </div>
  );
}