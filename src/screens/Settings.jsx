import React from 'react';
import Button from '../components/Button';

export default function Settings({ onNavigate }) {
  return (
    <div className="min-h-screen bg-gray-50/50 py-10 px-6">
      <div className="max-w-xl mx-auto bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
        
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Account Preferences</h1>
            <p className="text-sm text-gray-500">Configure notification loops and layout states</p>
          </div>
          <Button variant="outline" className="text-xs" onClick={() => onNavigate('profile')}>Back</Button>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-all cursor-pointer">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Push Notifications</h3>
              <p className="text-xs text-gray-500">Receive system alerts for real-time application updates.</p>
            </div>
            <div className="w-10 h-6 bg-blue-600 rounded-full p-1 flex justify-end cursor-pointer">
              <div className="bg-white w-4 h-4 rounded-full"></div>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-all cursor-pointer">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Dark Mode (Beta)</h3>
              <p className="text-xs text-gray-500">Toggle dark palette system for UI canvas elements.</p>
            </div>
            <div className="w-10 h-6 bg-gray-200 rounded-full p-1 flex justify-start cursor-pointer">
              <div className="bg-white w-4 h-4 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
          <Button variant="primary" onClick={() => onNavigate('dashboard')}>
            Save Preferences
          </Button>
        </div>

      </div>
    </div>
  );
}