import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, X } from 'lucide-react';
import './FileUpload.css';

const FileUpload = ({ onFileUpload }) => {
    const [dragActive, setDragActive] = useState(false);
    const [file, setFile] = useState(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            validateAndSetFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const validateAndSetFile = (file) => {
        if (file.type === "application/pdf" || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
            setFile(file);
            onFileUpload(file);
        } else {
            alert("Please upload a PDF or DOCX file.");
        }
    };

    const clearFile = () => {
        setFile(null);
        onFileUpload(null);
    };

    return (
        <div className="upload-container glass-panel animate-fade-in">
            <h3 className="section-title">1. Upload Resume</h3>
            <p className="section-desc">Supported formats: PDF, DOCX</p>

            {!file ? (
                <div
                    className={`drop-zone ${dragActive ? 'active' : ''}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <input
                        type="file"
                        id="file-upload"
                        className="file-input"
                        onChange={handleChange}
                        accept=".pdf,.docx"
                    />
                    <label htmlFor="file-upload" className="drop-label">
                        <div className="icon-wrapper">
                            <Upload size={32} />
                        </div>
                        <p>Drag & drop or <span className="highlight">browse</span></p>
                    </label>
                </div>
            ) : (
                <div className="file-preview">
                    <div className="file-info">
                        <FileText size={24} className="text-primary" />
                        <div>
                            <p className="file-name">{file.name}</p>
                            <p className="file-size">{(file.size / 1024).toFixed(1)} KB</p>
                        </div>
                    </div>
                    <button onClick={clearFile} className="btn-icon">
                        <X size={20} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default FileUpload;
