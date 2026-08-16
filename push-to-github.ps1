# Prompt for Git remote URL and push the current repo to GitHub
if (!(Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Error "git not found. Install Git and retry."
  exit 1
}

$remote = Read-Host "Enter Git remote URL (e.g. https://github.com/you/peoplehub.git)"
if (-not $remote) { Write-Error "No remote provided."; exit 1 }

Write-Host "Setting remote origin to $remote"
git remote remove origin 2>$null
git remote add origin $remote

Write-Host "Pushing to origin main..."
git branch -M main
git push -u origin main

Write-Host "Done. If the push failed, ensure your credentials are available (GitHub CLI, credential manager, or SSH agent)."
