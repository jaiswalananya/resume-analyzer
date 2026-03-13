# AI Resume Analyzer

A full-stack resume analysis app that compares a PDF resume against a job description and returns:

- ATS compatibility score
- extracted skills
- missing skills
- improvement suggestions

## Stack

- Frontend: React, Vite, Tailwind CSS, Chart.js
- Backend: Node.js, Express, Multer, pdf-parse, Axios
- AI/NLP: Hugging Face Inference API

## Environment Variables

Create a `.env` file in the project root:

```env
HUGGINGFACE_API_KEY=your_key_here
```

## Run Locally

### Backend

```bash
cd server
npm install
node server.js
```

### Frontend

```bash
cd client
npm install
npm run dev
```

## Notes

- The backend allows only PDF uploads and enforces a 5MB limit.
- If the Hugging Face API key is missing or inference fails, the app falls back to local heuristics so the analyzer still works.
