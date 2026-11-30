import os
import io
import json
import pypdf
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()
from google import genai
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("GENAI_API_KEY")
if not api_key:
    raise ValueError("GENAI_API_KEY environment variable is not set")
client = genai.Client(api_key=api_key)

MODELS = [
    "gemini-3.5-flash-lite",
    "gemini-4-hydrogen",
    "gemini-4-neon",
    "gemini-4-carbon",
    "gemini-3.5-flash"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health():
    return {"status": "ok", "models": MODELS}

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
    
    prompt = f"""You are a professional resume parsing assistant. Extract ALL the following information from the resume below and return it as a valid JSON object:

REQUIRED FIELDS:
- name: Full name of the person
- email: Email address
- phone: Phone number
- location: City/Country or location if mentioned
- summary: Professional summary or objective if present

- skills: Array of skills mentioned (extract all keywords related to skills, technologies, tools, programming languages, etc.)

- work_experience: Array of objects, each with:
  * company: Company/Organization name
  * role: Job title/position
  * duration: Employment period (e.g., "Jan 2020 - Dec 2022" or "2020-2022")
  * location: Job location if mentioned
  * description: Job description or responsibilities
  * achievements: Array of key achievements or accomplishments at this role
  * technologies: Array of technologies/tools/languages used in this role

- education: Array of objects, each with:
  * degree: Degree type (e.g., Bachelor of Science, MBA)
  * institution: University/College name
  * year: Graduation year or period
  * field: Field of study
  * gpa: GPA if mentioned

IMPORTANT INSTRUCTIONS:
1. Extract ALL work experiences with complete details
2. For each work experience, extract company name, role, duration, and ANY description/achievements
3. Extract technologies and tools used for EACH role
4. Return ONLY valid JSON object with no explanations or extra text
5. Use empty strings or empty arrays for missing information
6. Make sure company details are NEVER empty - extract all company information mentioned
7. Ensure the response is valid JSON that can be parsed

Resume:
{resume_text}"""

    last_error = None
    
    for model in MODELS:
        try:
            print(f"Trying model: {model}")
            response = client.models.generate_content(
                model=model,
                contents=prompt
            )
            
            if not response or not hasattr(response, 'text'):
                last_error = "Invalid response"
                continue
            
            raw_text = response.text
            cleaned = raw_text.strip().removeprefix("```json").removeprefix("```").removesuffix("```").strip()
            parsed = json.loads(cleaned)
            print(f"Success with {model}")
            return parsed
            
        except json.JSONDecodeError as e:
            last_error = f"JSON Error: {str(e)}"
            print(f"Model {model} JSON Error: {last_error}")
            continue
        except Exception as e:
            last_error = str(e)
            print(f"Model {model} Error: {last_error}")
            error_str = str(e).lower()
            if "unavailable" in error_str or "high demand" in error_str or "503" in error_str:
                continue
            elif "not found" in error_str or "404" in error_str:
                continue
            continue
    
    raise HTTPException(
        status_code=503, 
        detail="All models are currently unavailable. Please try again in a moment."
    )
