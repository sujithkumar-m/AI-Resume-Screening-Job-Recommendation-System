import os
from pdfminer.high_level import extract_text
import docx

def extract_text_from_pdf(pdf_path):
    """
    Extract text from PDF using pdfminer.six
    """
    try:
        text = extract_text(pdf_path)
        return text
    except Exception as e:
        print(f"Error reading PDF: {e}")
        return ""

def extract_text_from_docx(docx_path):
    """
    Extract text from DOCX using python-docx
    """
    try:
        doc = docx.Document(docx_path)
        full_text = []
        for para in doc.paragraphs:
            full_text.append(para.text)
        return '\n'.join(full_text)
    except Exception as e:
        print(f"Error reading DOCX: {e}")
        return ""

def parse_resume(file_path):
    """
    Identify file type and extract text
    """
    _, file_extension = os.path.splitext(file_path)
    file_extension = file_extension.lower()
    
    if file_extension == '.pdf':
        return extract_text_from_pdf(file_path)
    elif file_extension == '.docx':
        return extract_text_from_docx(file_path)
    else:
        return "Unsupported file format"

if __name__ == "__main__":
    # Test
    print("Resume Parser Module Loaded")
