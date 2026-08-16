# Run frontend: installs deps if missing and starts Vite dev server
Set-Location -Path "$PSScriptRoot\frontend"
if (!(Get-Command npm -ErrorAction SilentlyContinue)) {
  Write-Error "npm not found. Install Node.js (https://nodejs.org/) and retry."
  exit 1
}
npm install
npm run dev
