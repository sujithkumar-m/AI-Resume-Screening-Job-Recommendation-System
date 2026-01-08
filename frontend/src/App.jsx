import React, { useState } from 'react';
import './index.css';
import FileUpload from './components/FileUpload';
import JobDescription from './components/JobDescription';
import Dashboard from './components/Dashboard';
import { ArrowRight, BarChart2 } from 'lucide-react';

function App() {
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalysis = () => {
    if (!file || !jobDesc) {
      alert("Please upload a resume and enter a job description.");
      return;
    }

    setLoading(true);
    // Mock API Call simulation
    setTimeout(() => {
      setAnalysis({
        match_score: 78,
        matched_skills: ["React", "Python", "JavaScript", "HTML/CSS"],
        missing_skills: ["AWS", "Docker", "Kubernetes"],
        recommendations: [
          "Complete an 'AWS Certified Cloud Practitioner' course to boost cloud skills.",
          "Learn Docker basics to handle containerized applications.",
          "Explore Kubernetes for orchestration."
        ]
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="container header-content">
          <div className="brand">
            <BarChart2 className="brand-icon" size={28} />
            <h1 className="heading-gradient">ResumeAI</h1>
          </div>
          <p className="subtitle">AI-Powered Skill Matcher</p>
        </div>
      </header>

      <main className="container main-content">
        <div className="input-section">
          <FileUpload onFileUpload={setFile} />
          <JobDescription onJobDescriptionChange={setJobDesc} />

          <div className="action-area">
            <button
              className="btn btn-primary"
              onClick={handleAnalysis}
              disabled={loading}
              style={{ width: '100%', fontSize: '1.1rem' }}
            >
              {loading ? 'Analyzing...' : (
                <>Analyze Compatibility <ArrowRight size={20} /></>
              )}
            </button>
          </div>
        </div>

        <div className="output-section">
          {analysis ? (
            <Dashboard analysis={analysis} />
          ) : (
            <div className="empty-state">
              <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <div style={{ color: 'var(--text-dim)', marginBottom: '1rem' }}>
                  <BarChart2 size={48} style={{ opacity: 0.5 }} />
                </div>
                <h3>Ready to Analyze</h3>
                <p style={{ color: 'var(--text-dim)' }}>Upload your resume and a job description to see your match score and personalized recommendations.</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
