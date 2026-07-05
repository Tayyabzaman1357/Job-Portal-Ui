import React, { useState } from 'react';
import InputField from '../components/InputField';
import Button from '../components/Button';

export default function PostJob({ onNavigate, onAddJob }) {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    type: 'Full-time',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.company) {
      alert("Please fill out the Title and Company fields.");
      return;
    }

    // Pass the structural parameters back to core matrix state
    onAddJob({
      ...formData,
      id: Date.now() // Unique runtime identifier
    });

    alert('Job opening published successfully inside the ecosystem!');
    onNavigate('dashboard');
  };

  return (
    <div className="min-h-screen py-10 px-6 flex justify-center items-center">
      <div className="glass-panel max-w-2xl w-full bg-black/40 border border-white/10 rounded-3xl p-8 shadow-2xl">
        
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/5">
          <div>
            <h1 className="text-xl font-black text-white">Post a New Opening</h1>
            <p className="text-xs text-gray-400 mt-1">Create high-visibility requirements for elite engineers</p>
          </div>
          <Button variant="outline" className="text-[10px]" onClick={() => onNavigate('dashboard')}>Cancel</Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <InputField 
            label="Job Title" 
            placeholder="e.g. Senior Product UI Engineer" 
            value={formData.title} 
            onChange={e => setFormData({...formData, title: e.target.value})} 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Company Name" placeholder="Axorvian Tech" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} />
            <InputField label="Job Location" placeholder="Remote / Hybrid" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Salary Range" placeholder="e.g. $60k - $80k" value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} />
            
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Job Type</label>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[#131426] text-white text-xs h-[46px] focus:outline-none focus:border-purple-500"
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
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Job Description</label>
            <textarea 
              rows="4" 
              placeholder="Outline specific platform architecture roles and team responsibilities..." 
              className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[#131426]/50 text-white text-xs focus:outline-none focus:border-purple-500"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <Button variant="primary" type="submit" className="w-full py-3 mt-4">
            Publish Job Listing
          </Button>
        </form>

      </div>
    </div>
  );
}