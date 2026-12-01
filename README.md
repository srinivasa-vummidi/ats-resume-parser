# Resume Parser & Job Matcher

A web app for extracting structured information from PDF resumes, viewing an ATS-style score, and comparing resume skills with a job description. The frontend is built with React, TypeScript, and Vite; the API uses FastAPI and Google Gemini for resume parsing.

## Features

- Extracts contact information, summary, skills, work experience, and education from text-based PDF resumes.
- Displays parsed resume data and an ATS-style score in the browser, with an option to download the parsed data as JSON.
- Compares resume content with skills recognized in a job description and reports matched skills, missing skills, and a keyword match score.
- Accepts PDF files up to 2 MB.

## Requirements

- Python 3.10 or later
- Node.js and npm
- A Google Gemini API key

## Setup

### 1. Configure the API

From the repository root, create a `.env` file containing your Gemini API key:

```env
GENAI_API_KEY=your_api_key_here
```

Install the Python dependencies and start the API:

```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install fastapi uvicorn pypdf google-genai python-dotenv python-multipart
uvicorn main:app --reload
```

The API runs at `http://localhost:8000`. Interactive API documentation is available at `http://localhost:8000/docs`.

### 2. Start the frontend

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite. The current frontend calls the API at `http://localhost:8000`.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Returns API health and the configured model list. |
| `POST` | `/parse-resume` | Accepts a PDF in the `file` multipart field and returns extracted resume data as JSON. |
| `POST` | `/analyze-resume-match` | Accepts a PDF in `file` and a `job_description`; returns job keywords and matched/missing skills with a keyword match score. |

The parser extracts text from PDFs, so scanned/image-only resumes without an embedded text layer may not be parsed. Job matching currently checks a limited, predefined set of skills and is not a comprehensive ATS evaluation.

## Privacy

Resume files contain personal information. The parsing endpoint sends extracted resume text to Google Gemini for processing. Only use resumes you are authorized to process, and review Google's applicable data-handling terms before using this app with real candidate data.
