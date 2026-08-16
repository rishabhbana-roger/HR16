# Run backend: installs deps if missing and starts the Express server
Set-Location -Path "$PSScriptRoot\backend"
if (!(Get-Command npm -ErrorAction SilentlyContinue)) {
  Write-Error "npm not found. Install Node.js (https://nodejs.org/) and retry."
  exit 1
}
npm install
npm start
