# Gundu Smart Ward — Advanced Demo

AI-assisted citizen information portal for **Ward No. 7, Suryabinayak Municipality, Bhaktapur**.

> **Demo only** — All service information is sample data. Ward verification is still pending.

## Features

| Feature | Description |
|---------|-------------|
| **12 government services** | Civil registration, recommendations, social security, complaints, business |
| **Structured answers** | Documents, deadline, fee, who, where — as clear cards |
| **Voice input** | Speak your question (Web Speech API, English + Nepali) |
| **PDF checklist** | Download a printable document checklist per service |
| **Category filter** | Civil / Recommendations / Social Security / Other |
| **Bilingual** | Full UI + answers in English and नेपाली |
| **PWA / Offline** | Service worker caches the app for offline use |
| **FastAPI backend** | Optional API at `/api/ask`, `/api/services` |
| **Smart matching** | Keyword scoring in both languages |

## Services included

**Civil registration:** Birth, Death, Marriage, Migration  
**Recommendations:** General recommendations, Relationship verification (नाता प्रमाणित)  
**Social security:** Senior citizen, Single woman, Disability allowance  
**Other:** Complaint registration, Business/firm recommendation, Ward contact info  

## Quick start (frontend only)

```bash
cd gundu-smart-ward
npx serve .
# or: python3 -m http.server 8080
```

Open the URL shown (e.g. http://localhost:3000).

## Optional: FastAPI backend

```bash
cd gundu-smart-ward/backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

- API docs: http://localhost:8000/docs  
- Ask: `GET /api/ask?question=birth+registration&lang=en`  
- List: `GET /api/services?lang=ne`  

## Project structure

```
gundu-smart-ward/
├── index.html          # Main UI
├── style.css
├── script.js           # Chat, voice, PDF, categories
├── kb.js               # Knowledge base (frontend)
├── sw.js               # Service worker (offline)
├── manifest.json       # PWA manifest
├── backend/
│   ├── main.py         # FastAPI app
│   ├── kb.json         # KB for API
│   └── requirements.txt
└── README.md
```

## Using voice & PDF

- Click the **microphone** button, allow mic access, speak your question.
- After an answer appears, click **Download checklist (PDF)** to get a printable list of documents.

## Adding a new service

1. Edit `kb.js` — add an object under `services` with `id`, `name`, `icon`, `category`, `keywords`, `sections` (en/ne), `checklist` (en/ne), `source`.
2. Re-export for the backend:
   ```bash
   node -e "const fs=require('fs'); eval(fs.readFileSync('kb.js','utf8')); fs.writeFileSync('backend/kb.json', JSON.stringify(KNOWLEDGE_BASE,null,2));"
   ```

## Contact (demo)

- Ward Office: **01-5090155**
- Municipality: **01-6619625**
- Email: official@suryabinayakmun.gov.np

---

Demo built for local exploration. Always confirm requirements with the ward office before applying.
