# Helper to start backend and frontend in separate terminals (Windows PowerShell)
if (!(Get-Command npm -ErrorAction SilentlyContinue)) {
  Write-Error "npm not found. Install Node.js (https://nodejs.org/) and retry."
  exit 1
}

Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\\backend'; npm install; npm start"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\\frontend'; npm install; npm run dev"
