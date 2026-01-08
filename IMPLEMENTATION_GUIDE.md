# AI Resume Screening & Job Recommendation System - Implementation Guide

## 1. Project Overview
This project is a full-stack AI application designed to help candidates optimize their resumes for Applicant Tracking Systems (ATS) and find relevant job roles. It leverages Natural Language Processing (NLP) to parse resumes, extract skills, and match them against job descriptions using semantic similarity.

## 2. Architecture
- **Frontend**: React (Vite) + TailwindCSS for a modern, responsive UI.
- **Backend**: Flask (Python) for API endpoints and direct integration with ML libraries.
- **ML/NLP Pipeline**:
    - **Parsing**: `pdfminer.six` or `PyPDF2` for text extraction; `python-docx` for Word docs.
    - **Entity Extraction**: `SpaCy` for Named Entity Recognition (NER) to find Skills, Org, Schools.
    - **Semantic Understanding**: `sentence-transformers` (BERT) for contextual embedding or `TfidfVectorizer` for keyword weighting.
    - **Matching**: `scikit-learn` (Cosine Similarity) to calculate match percentages.

## 3. Tech Stack Requirements
- **Python 3.9+**
- **Node.js 16+**
- **Key Python Libraries**: `spacy`, `scikit-learn`, `flask`, `flask-cors`, `pdfminer.six`, `transformers`, `torch`.

## 4. Implementation Steps

### Phase 1: Project Initialization & Setup
1.  **Directory Structure**: Create separate `backend/` and `frontend/` directories.
2.  **Backend Env**: Setup Python virtual environment and install dependencies (`requirements.txt`).
3.  **Frontend Init**: Initialize React app using Vite (`npm create vite@latest`).

### Phase 2: The NLP & ML Engine (Backend)
1.  **Resume Parsing Service**:
    - Create utility functions to extract raw text from PDF and DOCX files.
    - Implement cleaning pipelines (remove special characters, stop words).
2.  **Skill Extraction**:
    - Load a predefined `skills_db.json` (taxonomy of tech skills) or train a custom SpaCy NER model.
    - Match tokens in resume text against the skill database.
3.  **Similarity & Matching**:
    - Convert Resume text and Job Description text into vectors.
    - Calculate Cosine Similarity.
    - Logic to identify "Missing Skills" (set difference between JD skills and Resume skills).

### Phase 3: Backend API (Flask)
1.  **`/api/upload`**: Endpoint to accept file uploads, parse them, and return extracted data.
2.  **`/api/analyze`**: Endpoint receiving Job Description text and Resume ID/Content. Returns:
    - Match Score (0-100%)
    - Matched Skills
    - Missing Skills (Gap Analysis)

### Phase 4: Frontend Application (React)
1.  **Upload Component**: Drag-and-drop zone for resumes.
2.  **Job Input**: Text area for pasting Job Descriptions.
3.  **Dashboard**:
    - **Score Gauge**: Visual representation of the match score.
    - **Comparison Table**: Side-by-side view of extracted skills vs. required skills.
    - **Recommendations**: List of courses/resources for missing skills (hardcoded mapping for MVP).

### Phase 5: Refinement & Portfolio Polish
1.  **Visuals**: Use Chart.js or Recharts for skill confidence graphs.
2.  **Edge Cases**: Handle malformed PDFs and empty inputs gracefully.
3.  **Deployment**: Dockerize the application or provide a clear `docker-compose.yml`.

## 5. Development Roadmap
- [x] **Day 1**: Setup, Text Extraction Logic, Basic Flask App.
- [ ] **Day 2**: NLP Pipeline (SpaCy), Skill Matching Logic.
- [x] **Day 3**: Frontend UI (Upload, Dashboard), API Integration.
- [ ] **Day 4**: Visualizations, Polish, Final Testing.

## 6. Sample Data Structure (JSON)
```json
{
  "resume_data": {
    "name": "Jane Doe",
    "skills": ["Python", "React", "Flask", "Machine Learning"],
    "experience_years": 2
  },
  "analysis": {
    "match_score": 85.5,
    "missing_skills": ["Docker", "Kubernetes"],
    "recommendations": [
        "Learn Docker containers basics",
        "Understand Kubernetes orchestration"
    ]
  }
}
```
