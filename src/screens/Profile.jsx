import React from 'react';
import Button from '../components/Button';

export default function Profile({ onNavigate }) {
  const appliedJobs = [
    { id: 1, title: 'Frontend UI Developer', company: 'Axorvian Tech', status: 'Under Review', date: 'Applied June 28, 2026' },
    { id: 2, title: 'UI/UX Designer', company: 'Creative Fluid', status: 'Interview Scheduled', date: 'Applied July 01, 2026' }
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 py-10 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Profile Card Sidebar */}
        <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm text-center h-fit">
          <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-black mx-auto mb-4">
            TZ
          </div>
          <h2 className="text-xl font-bold text-gray-900">Tayyab zaman</h2>
          <p className="text-sm text-gray-500 mb-4">Product Design Intern</p>
          <div className="border-t border-gray-100 pt-4 text-left space-y-2 text-xs text-gray-600">
            <p>Karachi, Pakistan</p>
            <p>tayyab@axorvian.internal</p>
          </div>
          <Button variant="outline" className="w-full mt-6 text-xs" onClick={() => onNavigate('settings')}>
            Edit Settings
          </Button>
        </div>

        {/* Applications List (Task Requirement) */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">Tracked Applications</h3>
              <Button variant="secondary" className="text-xs" onClick={() => onNavigate('dashboard')}>
                Browse More
              </Button>
            </div>

            <div className="space-y-3">
              {appliedJobs.map((app) => (
                <div key={app.id} className="border border-gray-100 rounded-2xl p-4 flex justify-between items-center bg-gray-50/30">
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{app.title}</h4>
                    <p className="text-xs text-gray-500">{app.company} • {app.date}</p>
                  </div>
                  <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                    app.status === 'Interview Scheduled' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}