import React, { useState } from 'react';
import Dashboard from './screens/Dashboard';
import JobDetails from './screens/JobDetails';
import Auth from './screens/Auth';
const INITIAL_MATRIX = [
  { id: 1, title: 'Frontend UI Developer', company: 'Axorvian Tech', location: 'Karachi (Remote)', salary: '$45k - $60k', type: 'Full-time', description: 'Looking for a specialist proficient in React, Tailwind CSS, and Figma prototype conversion.' },
  { id: 2, title: 'Full-Stack Engineer', company: 'Nexus Labs', location: 'Hybrid', salary: '$70k - $90k', type: 'Contract', description: 'Manage robust REST APIs with Node.js and build sleek dashboard view layers.' },
  { id: 3, title: 'Lead UI/UX Designer', company: 'Creative Fluid', location: 'Remote', salary: '$50k - $65k', type: 'Full-time', description: 'Design complex design systems, high-fidelity prototypes, and design-to-code components.' },
  { id: 4, title: 'Product Management Intern', company: 'Axorvian Tech', location: 'Lahore Office', salary: 'Paid Internship', type: 'Internship', description: 'Assist product squads in mapping user flows, tracking core engineering sprints, and documenting features.' },
  { id: 5, title: 'DevOps & Cloud Engineer', company: 'CloudScale Inc', location: 'Remote', salary: '$85k - $110k', type: 'Full-time', description: 'Optimize AWS infrastructure pipelines, configure Docker containers, and scale Kubernetes orchestration setups.' },
  { id: 6, title: 'Mobile App Developer (Flutter)', company: 'SwiftMotion Games', location: 'Islamabad', salary: '$55k - $75k', type: 'Full-time', description: 'Build high-performance cross-platform applications using Dart, Flutter framework, and global state logic.' },
  { id: 7, title: 'Data Scientist / ML Engineer', company: 'Cortex Analytics', location: 'Remote (US Hours)', salary: '$95k - $130k', type: 'Full-time', description: 'Train machine learning models, implement custom NLP models, and clean high-volume analytical pipelines.' },
  { id: 8, title: 'QA Automation Specialist', company: 'VerifyTech Ltd', location: 'Hybrid', salary: '$40k - $55k', type: 'Contract', description: 'Write automated end-to-end user tests using Cypress and Selenium to secure daily staging builds.' },
  { id: 9, title: 'Technical Content Writer', company: 'DevMedia Group', location: 'Remote', salary: '$30k - $45k', type: 'Part-time', description: 'Draft comprehensive technical blogs, system architecture documentations, and clean developer guides.' },
  { id: 10, title: 'Cybersecurity Analyst', company: 'SecureNet Solutions', location: 'Karachi Office', salary: '$65k - $85k', type: 'Full-time', description: 'Monitor enterprise network infrastructures, identify zero-day vulnerabilities, and lead vulnerability audits.' },
  { id: 11, title: 'Growth Marketing Lead', company: 'SaaSify Inc', location: 'Remote', salary: '$50k - $70k', type: 'Full-time', description: 'Manage user acquisition funnels, monitor system attribution parameters, and scale search engine visibility.' },
  { id: 12, title: 'Backend Core Engineer (Go)', company: 'HighLoad Systems', location: 'Remote', salary: '$90k - $120k', type: 'Full-time', description: 'Develop low-latency concurrent microservices using Go, Redis caching layers, and PostgreSQL datastores.' },
  { id: 13, title: 'AI Automation Engineer', company: 'NeuralCraft', location: 'Remote', salary: '$100k - $140k', type: 'Full-time', description: 'Integrate Large Language Models (LLMs), build advanced AI agent networks, and configure semantic search vector DBs.' },
  { id: 14, title: 'SEO Specialist & Strategist', company: 'RankUp Agency', location: 'Remote', salary: '$35k - $50k', type: 'Contract', description: 'Audit organic visibility metrics, conduct production keyword mapping, and scale high-authority link footprints.' },
  { id: 15, title: 'Blockchain Solutions Architect', company: 'Decentral Labs', location: 'Hybrid', salary: '$110k - $150k', type: 'Full-time', description: 'Architect gas-optimized Solidity smart contracts, deploy secure Web3 dApps, and maintain multi-chain nodes.' }
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("login");
  const [selectedJob, setSelectedJob] = useState(null);
const [user, setUser] = useState(null);
 const handleLogout = () => {
    setUser(null);
    setCurrentScreen('login');
  };

  return (
    <div>
      {currentScreen === 'login' && (
        <Auth onNavigate={setCurrentScreen} setUser={setUser} />
      )}
      {currentScreen === 'dashboard' && (
        <Dashboard 
          onNavigate={setCurrentScreen} 
          setSelectedJob={setSelectedJob} 
          jobsList={INITIAL_MATRIX} 
          user={user} 
          onLogout={handleLogout} 
        />
      )}
      {currentScreen === 'details' && (
        <JobDetails job={selectedJob} onNavigate={setCurrentScreen} />
      )}
    </div>
  );
}