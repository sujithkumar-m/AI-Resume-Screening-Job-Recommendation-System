import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { BookOpen, Check, AlertTriangle } from 'lucide-react';
import './Dashboard.css';

const Dashboard = ({ analysis }) => {
    if (!analysis) return null;

    const { match_score, matched_skills, missing_skills, recommendations } = analysis;

    const scoreData = [
        { name: 'Match', value: match_score },
        { name: 'Gap', value: 100 - match_score }
    ];

    const COLORS = ['#10b981', '#334155'];

    return (
        <div className="dashboard-container animate-fade-in" style={{ animationDelay: '0.2s' }}>

            {/* Top Stats Row */}
            <div className="stats-grid">
                <div className="glass-panel score-card">
                    <h4>Match Score</h4>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={160}>
                            <PieChart>
                                <Pie
                                    data={scoreData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={70}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                    startAngle={90}
                                    endAngle={-270}
                                >
                                    {scoreData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                                    ))}
                                </Pie>
                                <text x="50%" y="50%" dy={8} textAnchor="middle" fill="#fff" fontSize={24} fontWeight="bold">
                                    {match_score}%
                                </text>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-panel summary-card">
                    <h4>Analysis Summary</h4>
                    <div className="summary-item">
                        <div className="badge success">{matched_skills.length} Matched</div>
                        <span>Excellent alignment in core tech.</span>
                    </div>
                    <div className="summary-item">
                        <div className="badge warning">{missing_skills.length} Missing</div>
                        <span>Critical gaps identified.</span>
                    </div>
                </div>
            </div>

            {/* Skills Comparison */}
            <div className="glass-panel skills-panel">
                <h4 className="card-title">Skill Gap Analysis</h4>
                <div className="skills-grid">
                    <div className="skills-column">
                        <h5 className="col-header success-text"><Check size={18} /> Matched Skills</h5>
                        <div className="tags-container">
                            {matched_skills.map(skill => (
                                <span key={skill} className="skill-tag match">{skill}</span>
                            ))}
                        </div>
                    </div>
                    <div className="skills-column">
                        <h5 className="col-header warning-text"><AlertTriangle size={18} /> Missing Skills</h5>
                        <div className="tags-container">
                            {missing_skills.map(skill => (
                                <span key={skill} className="skill-tag miss">{skill}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Recommendations */}
            <div className="glass-panel recommendations-panel">
                <h4 className="card-title">Recommended Actions</h4>
                <div className="rec-list">
                    {recommendations.map((rec, idx) => (
                        <div key={idx} className="rec-item">
                            <BookOpen size={20} className="rec-icon" />
                            <div>
                                <p className="rec-text">{rec}</p>
                                <a href="#" className="rec-link">Find courses &rarr;</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
