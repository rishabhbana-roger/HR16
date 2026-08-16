# PeopleHub v0.1.0

Initial scaffold of PeopleHub — HR Portal

Included:
- Vite + React + TypeScript frontend with Dashboard, Leave, Employees, Policies pages
- Floating HR chat popup wired to POST `/api/chat`
- Express backend with `@azure/openai` integration and Netlify Function fallback
- Netlify config and function, `.env.example`, and run scripts for Windows PowerShell

Notes:
- This is an initial scaffold for local development and Netlify deployment. Set Azure environment variables for a live agent: see `.env.example`.
