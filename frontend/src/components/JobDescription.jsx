import React, { useState } from 'react';
import './JobDescription.css';

const JobDescription = ({ onJobDescriptionChange }) => {
    const [text, setText] = useState('');

    const handleChange = (e) => {
        const val = e.target.value;
        setText(val);
        onJobDescriptionChange(val);
    };

    return (
        <div className="jd-container glass-panel animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h3 className="section-title">2. Job Description</h3>
            <p className="section-desc">Paste the job description to find the match score.</p>

            <textarea
                className="jd-textarea"
                placeholder="Paste job description here (e.g., 'We are looking for a Python Developer with React experience...')"
                value={text}
                onChange={handleChange}
                rows={6}
            />
        </div>
    );
};

export default JobDescription;
