import React from 'react';
import Button from './Button';

export default function JobCard({ job, onApply }) {
  // Vibrant badges generator based on job state
  const getBadgeColor = (type) => {
    if (type === 'Full-time') return 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30';
    if (type === 'Internship') return 'bg-amber-500/20 text-amber-400 border border-amber-500/30';
    return 'bg-purple-500/20 text-purple-400 border border-purple-500/30';
  };

  return (
    <div className="glass-panel rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-[0_10px_30px_rgba(168,85,247,0.15)] flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className={`px-2.5 py-1 text-[10px] font-bold uppercase rounded-xl tracking-wider ${getBadgeColor(job.type)}`}>
            {job.type}
          </span>
          <span className="text-xs font-bold text-pink-400 tracking-wide">{job.salary}</span>
        </div>
        <h3 className="text-base font-extrabold text-white tracking-tight mb-1">{job.title}</h3>
        <p className="text-xs text-cyan-400/80 font-medium mb-4">{job.company} • {job.location}</p>
        <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed mb-6">{job.description}</p>
      </div>
      <Button variant="primary" className="w-full" onClick={() => onApply(job)}>
        Apply Now
      </Button>
    </div>
  );
}