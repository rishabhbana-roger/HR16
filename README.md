# PeopleHub — HR Portal

This repo is a full-stack HR Portal with an embedded AI chat assistant powered by Azure OpenAI. It includes a Vite + React + TypeScript frontend, a Node/Express backend `/api/chat`, and a Netlify Function implementation so the agent can run serverless.

File tree

```
/frontend
  package.json
  vite.config.ts
  tsconfig.json
  index.html
  src/
    main.tsx
    App.tsx
    components/
      Sidebar.tsx
      ChatPopup.tsx
    pages/
      Dashboard.tsx
      Leave.tsx
      Employees.tsx
      Policies.tsx
    data/
      announcements.json
      leave.json
      employees.json
      policies.json
    styles/*.module.css
/backend
  package.json
  index.js
  chatHandler.js
/netlify
  functions/chat.ts
.env.example
.gitignore
netlify.toml
README.md
```

Local run

1. Install frontend deps

```bash
cd frontend
npm install
```

2. Install backend deps

```bash
cd backend
npm install
```

3. Start backend server

```bash
cd backend
npm start
```

4. Start frontend dev server (new terminal)

```bash
cd frontend
npm run dev
```

Notes
- The frontend dev server proxies `/api` requests to `http://localhost:4000` so the chat popup can call `/api/chat` locally.
- If `AZURE_OPENAI_*` env vars are not set, the backend returns a canned demo reply so the chat still works.

Netlify deploy

1. Create a GitHub repo and push this project.
2. In Netlify, connect the GitHub repo.
3. Build settings: set the build command to `cd frontend && npm install && npm run build` and set the publish directory to `frontend/dist`.
4. In Netlify project settings → Environment variables, add:

- `AZURE_OPENAI_ENDPOINT`
- `AZURE_OPENAI_API_KEY`
- `AZURE_OPENAI_DEPLOYMENT`

These environment variables keep your Azure key server-side for the Netlify Function.

Netlify CLI (optional, automated)

If you prefer to create and deploy the Netlify site from your machine, install the Netlify CLI and run the included helper:

```powershell
npm install -g netlify-cli
cd path\to\repo
.\netlify-deploy.ps1
```

The script will create a site (or use the provided name), build the frontend, deploy the site, and optionally set the three `AZURE_OPENAI_*` environment variables.


Verification checklist (precision controls)

- Colors in CSS: `#1f3a5f` (primary navy), `#2e8b76` (accent teal), `#f5f7fa` (background), `#1a1a1a` (text).
- Header title reads exactly: "PeopleHub — HR Portal".
- Chat launcher label reads exactly: "Ask HR".
- Agent initial message reads exactly: "Hi, I'm your HR assistant. Ask me about leave, payroll, or policies.".
- API endpoint path: POST `/api/chat` returns `{ reply }`.

If you want, I can run quick checks or open specific files next.

Quick Git + Netlify helper

1. Initialize git, commit, and push (run locally):

```bash
git init
git add --all
git commit -m "chore: scaffold PeopleHub HR Portal with chat function"
git branch -M main
git remote add origin https://github.com/<your-username>/peoplehub.git
git push -u origin main
```

2. In Netlify: connect the GitHub repo, set the build command to `cd frontend && npm install && npm run build`, set publish directory to `frontend/dist`, and set the three environment variables from `.env.example` under Project → Settings → Environment.

3. Optional: use `run-all.ps1` to open backend and frontend locally (Windows PowerShell).

Push helper

To push this repository to GitHub from your machine, run:

```powershell
.\push-to-github.ps1
```

The script will prompt for the remote URL and push the `main` branch. Ensure your Git credentials are available.

Smoke test

After starting the backend (and the frontend if desired), run the smoke test to verify the chat API is responding:

```powershell
.\smoke-test.ps1
```

The script posts a test message to `http://localhost:4000/api/chat` and prints the assistant reply.



