import React, { useState } from 'react';
import Button from '../components/Button';
import InputField from '../components/InputField';

export default function JobDetails({ job, onNavigate }) {
  const [showForm, setShowForm] = useState(false);
  const [applied, setApplied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: job ? job.title : '',
    experience: ''
  });

  if (!job) return <div className="p-8 text-center">No job selected.</div>;

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Form verification and mock submission
    setApplied(true);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-10 px-6">
      <div className="max-w-3xl mx-auto bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
        
        {/* Navigation Link */}
        <button onClick={() => onNavigate('dashboard')} className="text-sm font-medium text-gray-500 hover:text-blue-600 mb-6 flex items-center gap-1">
          ← Back to All Listings
        </button>

        {/* Job Info Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6 mb-6">
          <div>
            <span className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-full">{job.type}</span>
            <h1 className="text-3xl font-black text-gray-950 mt-3 mb-1">{job.title}</h1>
            <p className="text-gray-600 font-medium">{job.company} • {job.location}</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-gray-900">{job.salary}</p>
            <p className="text-xs text-gray-400 mt-1">Posted recently</p>
          </div>
        </div>

        {/* Form State Toggle Condition */}
        {!showForm ? (
          <>
            {/* Job Description View */}
            <div className="prose text-gray-600 space-y-4 mb-8">
              <h3 className="text-lg font-bold text-gray-900">Job Description</h3>
              <p>{job.description}</p>
              <h3 className="text-lg font-bold text-gray-900">Requirements & Core Skills</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                <li>Demonstrated ability in wireframing and prototyping interactive flows.</li>
                <li>Strong foundation in visual hierarchy, layout spacing, and responsive breakpoints.</li>
              </ul>
            </div>

            {/* Action Footer */}
            <div className="flex items-center justify-between bg-blue-50/50 p-4 rounded-2xl border border-blue-100/50">
              <span className="text-sm text-gray-600 font-medium">
                {applied ? "Application submitted for this role." : "Ready to join our engineering crew?"}
              </span>
              <Button 
                variant={applied ? "secondary" : "primary"} 
                onClick={() => setShowForm(true)}
                disabled={applied}
              >
                {applied ? "✓ Applied Successfully" : "Apply Now"}
              </Button>
            </div>
          </>
        ) : (
          /* Interactive Application Form */
          <div className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100 mt-4 animate-fadeIn">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Application Form</h3>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              <InputField 
                label="Full Name" 
                placeholder="Enter your name" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              
              <InputField 
                label="Email Address" 
                type="email" 
                placeholder="name@example.com" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />

              <InputField 
                label="Target Role" 
                value={formData.role} 
                onChange={(e) => setFormData({...formData, role: e.target.value})}
              />

              <div>
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5 block">
                  Years of Experience
                </label>
                <select 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 bg-white text-sm h-[46px]"
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  required
                >
                  <option value="">Select Experience Level</option>
                  <option value="entry">Entry Level (0-1 years)</option>
                  <option value="intermediate">Intermediate (2-4 years)</option>
                  <option value="senior">Senior (5+ years)</option>
                </select>
              </div>

              {/* Form Action Controls */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <Button variant="outline" type="button" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit">
                  Submit Application
                </Button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}