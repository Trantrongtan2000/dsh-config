<#
.SYNOPSIS
    DeepSeek Harness - Windows 11 Automated Optimization Setup
.DESCRIPTION
    Deploys optimized settings, installs essential plugins (dsh-context, dsh-vision-toolkit, dsh-local-memory),
    and condenses skill catalog descriptions for maximum token efficiency.
#>

$ErrorActionPreference = "Stop"

Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host " DeepSeek Harness (DSH) - Windows Optimization Setup " -ForegroundColor Cyan
Write-Host "=====================================================" -ForegroundColor Cyan

$DshDir = "$HOME\.dsh"
$ProfilesWebDir = "$DshDir\profiles\web"

# 1. Create directory structure if needed
if (-not (Test-Path $ProfilesWebDir)) {
    New-Item -ItemType Directory -Path $ProfilesWebDir -Force | Out-Null
}

# 2. Deploy optimized settings.yaml
Write-Host "[1/4] Deploying optimized settings.yaml..." -ForegroundColor Green
Copy-Item "$PSScriptRoot\..\settings.yaml" "$DshDir\settings.yaml" -Force

# 3. Deploy web profile package.json
Write-Host "[2/4] Deploying profiles/web/package.json..." -ForegroundColor Green
Copy-Item "$PSScriptRoot\..\profiles\web\package.json" "$ProfilesWebDir\package.json" -Force

# 4. Install plugin dependencies
Write-Host "[3/4] Installing web profile plugin packages..." -ForegroundColor Green
Push-Location $ProfilesWebDir
try {
    pnpm install
} catch {
    Write-Host "[!] pnpm failed, falling back to npm..." -ForegroundColor Yellow
    npm install
}
Pop-Location

# 5. Sanitize skill descriptions
Write-Host "[4/4] Optimizing skill catalog descriptions (≤100 chars)..." -ForegroundColor Green
node "$PSScriptRoot\sanitize-skills.mjs"

Write-Host "`n[✓] Setup completed successfully!" -ForegroundColor Green
Write-Host "Launch DSH Web by running: dsh web (or node deepseek-harness/apps/cli/lib/bin.js web)" -ForegroundColor Cyan
