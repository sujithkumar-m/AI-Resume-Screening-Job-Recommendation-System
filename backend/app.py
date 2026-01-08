from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from resume_parser import parse_resume
from skill_extractor import clean_text, extract_skills

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "service": "resume-screening-api"})

@app.route('/api/upload', methods=['POST'])
def upload_resume():
    if 'resume' not in request.files:
        return jsonify({"error": "No file part"}), 400
    
    file = request.files['resume']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
    
    if file:
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], file.filename)
        file.save(filepath)
        
        # 1. Parse Text
        raw_text = parse_resume(filepath)
        cleaned_text = clean_text(raw_text)
        
        # 2. Extract Skills
        skills = extract_skills(cleaned_text)
        
        extracted_data = {
            "filename": file.filename,
            "text_preview": cleaned_text[:200] + "...",
            "extracted_skills": skills,
            "message": "File processed successfully"
        }
        
        return jsonify(extracted_data), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
