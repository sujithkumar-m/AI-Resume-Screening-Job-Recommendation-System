import spacy
import re

# Load SpaCy model - ensure you run `python -m spacy download en_core_web_sm`
try:
    nlp = spacy.load("en_core_web_sm")
except:
    print("Warning: Spacy model 'en_core_web_sm' not found. Please download it.")
    nlp = spacy.blank("en")

def clean_text(text):
    """
    Clean text by removing special characters and extra spaces
    """
    text = text.replace('\n', ' ')
    text = re.sub(r'[^a-zA-Z0-9\s.@]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def extract_skills(text, skill_db=None):
    """
    Extract skills from text based on a skill database or NER.
    For this MVP, we used a predefined list if skill_db is None.
    """
    if skill_db is None:
        # Mini sample database
        skill_db = [
            "Python", "Java", "C++", "JavaScript", "React", "Flask", 
            "Node.js", "SQL", "Machine Learning", "Data Science",
            "Docker", "Kubernetes", "AWS", "Git", "HTML", "CSS"
        ]
    
    doc = nlp(text)
    found_skills = set()
    
    # 1. Direct Keyword Matching (Case Insensitive)
    text_lower = text.lower()
    for skill in skill_db:
        if re.search(r'\b' + re.escape(skill.lower()) + r'\b', text_lower):
            found_skills.add(skill)
            
    # 2. (Optional) Use NER for entities like ORG or custom labels if trained
    # for ent in doc.ents:
    #     if ent.label_ == "SKILL":
    #         found_skills.add(ent.text)
            
    return list(found_skills)

if __name__ == "__main__":
    sample_text = "I am a software engineer with experience in Python, React, and Machine Learning."
    print("Extracted:", extract_skills(sample_text))
