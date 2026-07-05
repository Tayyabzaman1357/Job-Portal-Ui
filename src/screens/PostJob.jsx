import React, { useState } from 'react';
import InputField from '../components/InputField';
import Button from '../components/Button';

export default function PostJob({ onNavigate }) {
  const [formData, setFormData] = useState({ title: '', company: '', location: '', salary: '', type: 'Full-time', desc: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Job Requirement Posted successfully inside the ecosystem!');
    onNavigate('dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-10 px-6">
      <div className="max-w-2xl mx-auto bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
        
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Post a New Opening</h1>
            <p className="text-sm text-gray-500">Create high-visibility requirements for elite engineers</p>
          </div>
          <Button variant="outline" onClick={() => onNavigate('dashboard')}>Cancel</Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField label="Job Title" placeholder="e.g. Senior Product UI Engineer" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Company Name" placeholder="Axorvian Tech" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} />
            <InputField label="Job Location" placeholder="Remote / Hybrid" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Salary Range" placeholder="e.g. $60k - $80k" value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} />
            
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Job Type</label>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 bg-gray-50/50 text-sm h-[46px]"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value})}
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Internship</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5-2 block mb-1">Job Description</label>
            <textarea 
              rows="4" 
              placeholder="Outline specific platform architecture roles and team responsibilities..." 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 text-sm bg-gray-50/50"
              value={formData.desc}
              onChange={e => setFormData({...formData, desc: e.target.value})}
            />
          </div>

          <Button variant="primary" className="w-full py-3 mt-4">Publish Job Listing</Button>
        </form>

      </div>
    </div>
  );
}