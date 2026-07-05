import React, { useState } from 'react';
import JobCard from '../components/JobCard';
import Button from '../components/Button';

export default function Dashboard({ onNavigate, setSelectedJob, jobsList = [], user, onLogout }) {
  const [search, setSearch] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false); // Dropdown control state

  const handleApply = (job) => {
    setSelectedJob(job);
    onNavigate('details');
  };

  const filteredJobs = jobsList.filter(job => 
    job.title.toLowerCase().includes(search.toLowerCase()) || 
    job.company.toLowerCase().includes(search.toLowerCase())
  );

  // User ke naam ka pehla letter nikalne ke liye logic
  const userInitial = user && user.name ? user.name.charAt(0).toUpperCase() : 'U';

  return (
    <div className="min-h-screen pb-20">
      {/* Top Navbar */}
      <nav className="border-b border-white/5 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between relative">
          
          {/* Logo */}
          <div className="text-xl font-black tracking-wider text-white cursor-pointer" onClick={() => onNavigate('dashboard')}>
            AXORVIAN <span className="text-cyan-400 text-sm font-bold bg-cyan-950/40 border border-cyan-800/30 px-2 py-0.5 rounded-lg ml-1">JOBS</span>
          </div>

          {/* Controls: Job Post Action & User Profile Avatar */}
          <div className="flex items-center gap-5 relative">
            
            {/* Interactive Job Post Trigger Button */}
            <button 
              onClick={() => onNavigate('post-job')} 
              className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 hover:from-pink-300 hover:to-cyan-300 bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl transition-all shadow-sm active:scale-95"
            >
              + Post a Job
            </button>

            <span className="text-xs font-medium text-gray-400 hidden sm:inline">
              Welcome, <span className="text-white font-bold">{user ? user.name : 'Guest'}</span>
            </span>

            {/* Colorful Avatar Button */}
            <div className="relative">
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-400 text-white flex items-center justify-center text-sm font-black shadow-lg shadow-pink-500/20 hover:scale-105 transition-transform border border-white/20 focus:outline-none"
              >
                {userInitial}
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <>
                  {/* Backdrop Overlay */}
                  <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)}></div>
                  
                  <div className="absolute right-0 mt-3 w-64 rounded-2xl bg-[#131426] border border-white/10 p-4 shadow-2xl z-20 animate-fadeIn">
                    <div className="pb-3 mb-3 border-b border-white/5">
                      <p className="text-xs font-bold text-white truncate">{user ? user.name : 'Axorvian User'}</p>
                      <p className="text-[11px] text-gray-400 truncate mt-0.5">{user ? user.email : 'user@axorvian.internal'}</p>
                    </div>
                    
                    <div className="space-y-1 mb-2">
                      <button onClick={() => { setDropdownOpen(false); onNavigate('profile'); }} className="w-full text-left px-3 py-2 text-xs font-medium text-gray-300 hover:bg-white/5 rounded-xl transition-colors">
                        👤 My Profile & Apps
                      </button>
                      <button onClick={() => { setDropdownOpen(false); onNavigate('notifications'); }} className="w-full text-left px-3 py-2 text-xs font-medium text-gray-300 hover:bg-white/5 rounded-xl transition-colors flex justify-between items-center">
                        <span>🔔 Alerts & Logs</span>
                        <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                      </button>
                      <button onClick={() => { setDropdownOpen(false); onNavigate('settings'); }} className="w-full text-left px-3 py-2 text-xs font-medium text-gray-300 hover:bg-white/5 rounded-xl transition-colors">
                        ⚙️ System Preferences
                      </button>
                    </div>

                    <button 
                      onClick={() => { setDropdownOpen(false); onLogout(); }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-red-400 hover:bg-red-500/10 rounded-xl transition-colors border-t border-white/5 pt-3"
                    >
                      🛑 Logout Account
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

        </div>
      </nav>

      {/* Grid Content */}
      <div className="max-w-7xl mx-auto px-6 mt-8">
        
        {/* Colorful Jumbo Hero Banner */}
        <div className="relative rounded-[32px] overflow-hidden p-8 md:p-12 mb-12 bg-gradient-to-r from-purple-900/40 to-cyan-900/40 border border-white/10">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-6">
            Find Open Ecosystem <span className="gradient-text-vivid">Positions</span>
          </h1>
          <div className="flex max-w-md bg-black/40 border border-white/10 p-1.5 rounded-2xl">
            <input 
              type="text"
              placeholder="Filter active listings..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent px-4 text-xs text-white focus:outline-none placeholder-gray-500"
            />
          </div>
        </div>

        {/* Section Heading */}
        <div className="mb-8">
          <h2 className="text-lg font-extrabold tracking-wide text-white inline-block relative">
            Discover Your Next Opportunity
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500"></span>
          </h2>
        </div>

        {/* Dynamic Job Cards Grid */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map(job => (
              <JobCard key={job.id} job={job} onApply={handleApply} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
            <p className="text-gray-400 text-sm font-medium">No active positions match your search criteria.</p>
          </div>
        )}

      </div>
    </div>
  );
}