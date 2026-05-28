# Run after creating https://github.com/new with name: koinx-tax-loss-harvesting
# Or install GitHub CLI and run: gh auth login && gh repo create koinx-tax-loss-harvesting --public --source=. --push

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot\..

if (-not (git remote get-url origin 2>$null)) {
  git remote add origin https://github.com/ayushraj772/koinx-tax-loss-harvesting.git
}

git push -u origin main
Write-Host "`nDone! Repo: https://github.com/ayushraj772/koinx-tax-loss-harvesting" -ForegroundColor Green
