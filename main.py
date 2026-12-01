import os
import io
import json
import re
import pypdf
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
app = FastAPI()
from google import genai
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("GENAI_API_KEY")
if not api_key:
    raise ValueError("GENAI_API_KEY environment variable is not set")
client = genai.Client(api_key=api_key)

MODELS = ["gemini-3.8-flash", "gemini-3.7-flash", "gemini-3.5-flash", "gemini-2.5-flash", "gemini-1.5-flash"]

app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

class JobDescription(BaseModel):
    job_text: str

def extract_keywords(text: str) -> dict:
    text_lower = text.lower()
    keywords = {
        "required": [],
        "skills": [],
        "tools": [],
        "soft_skills": []
    }
    
    # Extract skills/tools mentioned
    skill_patterns = r'\b(?:python|java|javascript|react|nodejs|sql|aws|docker|kubernetes|git|figma|ui|ux|communication|leadership|teamwork)\b'
    for match in re.finditer(skill_patterns, text_lower):
        keywords["skills"].append(match.group())
    
    # Extract years of experience requirement
    exp_match = re.search(r'(\d+)\+?\s*(?:years?|yrs?)\s+(?:of\s+)?experience', text_lower)
    if exp_match:
        keywords["required_exp"] = int(exp_match.group(1))
    
    return keywords

def calculate_keyword_match(resume_text: str, job_keywords: dict) -> dict:
    resume_lower = resume_text.lower()
    matched = []
    missing = []
    
    for skill in job_keywords.get("skills", []):
        if skill.lower() in resume_lower:
            matched.append(skill)
        else:
            missing.append(skill)
    
    match_score = int((len(matched) / max(len(job_keywords.get("skills", [])), 1)) * 100) if job_keywords.get("skills") else 0
    
    return {"matched": list(set(matched)), "missing": list(set(missing)), "match_score": match_score}

@app.get("/health")
async def health():
    return {"status": "ok", "models": MODELS}

@app.post("/analyze-resume-match")
async def analyze_resume_match(file: UploadFile = File(...), job_description: str = ""):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
    
    file_bytes = file.file.read()
    if len(file_bytes) > 2 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large")
    
    try:
        pdf_file = io.BytesIO(file_bytes)
        reader = pypdf.PdfReader(pdf_file)
        resume_text = "".join(page.extract_text() or "" for page in reader.pages).strip()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to parse PDF: {str(e)}")
    
    if not resume_text:
        raise HTTPException(status_code=400, detail="No text in PDF")
    
    # Extract keywords from job description
    job_keywords = extract_keywords(job_description)
    
    # Calculate match
    keyword_match = calculate_keyword_match(resume_text, job_keywords)
    
    return {"keyword_match": keyword_match, "job_keywords": job_keywords}

@app.post("/parse-resume")
async def parse_resume(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
    file_bytes = file.file.read()
    if len(file_bytes) > 2 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large. Maximum allowed size is 2MB.")
    try:
        pdf_file = io.BytesIO(file_bytes)
        reader = pypdf.PdfReader(pdf_file)
        text_content = ""
        for page in reader.pages:
            page_text = page.extract_text() or ""
            if page_text:
                text_content += page_text
        resume_text = text_content.strip()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to parse PDF: {str(e)}")

    if not resume_text:
        raise HTTPException(status_code=400, detail="No text could be extracted from the PDF.")
    
    prompt = f"""Extract resume data as JSON: name, email, phone, location, summary, skills (array), work_experience (array with company, role, duration, location, description, achievements, technologies), education (array with degree, institution, year, field, gpa).
Resume: {resume_text}"""

    last_error = None
    
    for model in MODELS:
        try:
            response = client.models.generate_content(model=model, contents=prompt)
            if not response or not hasattr(response, 'text'):
                last_error = "Invalid response"
                continue
            
            raw_text = response.text
            cleaned = raw_text.strip().removeprefix("```json").removeprefix("```").removesuffix("```").strip()
            parsed = json.loads(cleaned)
            return parsed
            
        except json.JSONDecodeError as e:
            last_error = str(e)
            continue
        except Exception as e:
            last_error = str(e)
            continue
    
    raise HTTPException(status_code=503, detail="All models unavailable. Please try again.")
