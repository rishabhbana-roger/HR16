# Netlify deploy helper (requires Netlify CLI: https://docs.netlify.com/cli/get-started/)
if (!(Get-Command netlify -ErrorAction SilentlyContinue)) {
  Write-Error "Netlify CLI not found. Install it with: npm install -g netlify-cli"
  exit 1
}

Write-Host "This script will create a Netlify site, build the frontend, deploy, and optionally set AZURE env vars."

$siteName = Read-Host "Enter desired Netlify site name (leave blank to let Netlify generate)"

if ($siteName) {
  Write-Host "Creating site: $siteName"
  $createJson = netlify sites:create --name $siteName --json 2>&1
} else {
  Write-Host "Creating site with generated name"
  $createJson = netlify sites:create --json 2>&1
}

try {
  $siteObj = $createJson | ConvertFrom-Json
  $siteId = $siteObj.id
  $siteUrl = $siteObj.ssl_url
  Write-Host "Created site: $siteUrl (id: $siteId)"
} catch {
  Write-Error "Failed to create site. Netlify output:`n$createJson"
  exit 1
}

Write-Host "Building frontend..."
Set-Location -Path "$PSScriptRoot\frontend"
if (!(Test-Path node_modules)) { npm install }
npm run build

Set-Location -Path $PSScriptRoot

Write-Host "Deploying to Netlify (this may take a moment)..."
netlify deploy --dir=frontend/dist --functions=netlify/functions --prod --site $siteId

$setVars = Read-Host "Do you want to set Azure env vars now? (y/N)"
if ($setVars -match '^[Yy]') {
  $endpoint = Read-Host "AZURE_OPENAI_ENDPOINT (or leave blank to skip)"
  if ($endpoint) { netlify env:set AZURE_OPENAI_ENDPOINT $endpoint --site $siteId }
  $key = Read-Host "AZURE_OPENAI_API_KEY (or leave blank to skip)"
  if ($key) { netlify env:set AZURE_OPENAI_API_KEY $key --site $siteId }
  $deployment = Read-Host "AZURE_OPENAI_DEPLOYMENT (or leave blank to skip)"
  if ($deployment) { netlify env:set AZURE_OPENAI_DEPLOYMENT $deployment --site $siteId }
  Write-Host "Environment variables set. You may need to trigger a new deploy from the Netlify UI or re-run this script to deploy changes."
}

Write-Host "Netlify deploy complete. Site URL: $siteUrl"
