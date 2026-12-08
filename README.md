# DisasterWatch

An academic Next.js prototype for AI-assisted disaster incident reporting, risk assessment and response-status tracking.

## Requirements
- Node.js 20.9 or later
- npm
- Gemini API key (optional for the dashboard; required for AI risk assessment)

## Setup
```bash
npm install
```

Create `.env.local` in the project root:
```env
GEMINI_API_KEY=your_actual_key
GEMINI_MODEL=gemini-2.5-flash
```

Run:
```bash
npm run dev
```
Open http://localhost:3000

## Features
- Responsive monitoring dashboard and incident statistics
- Create, view, filter, update and delete incident reports
- React Context API for shared incident state
- localStorage persistence in the browser
- REST API route at `/api/analyze` for Gemini-powered risk assessment
- Loading and error handling for AI requests

## Important scope note
This is a classroom demonstration prototype. It does not connect to real sensors, verify live disaster events, send real emergency alerts, or dispatch emergency services. AI output is advisory and must not replace official emergency guidance.

## Deployment
Push the project to GitHub and import the repository into Vercel. Add `GEMINI_API_KEY` and `GEMINI_MODEL` in Vercel Project Settings > Environment Variables, then redeploy.
