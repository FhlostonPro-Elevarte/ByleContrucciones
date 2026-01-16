# SaaS Factory Sync Script
# Usage: ./saas-factory-sync.ps1

$MasterFactoryNN = "c:\Users\Fhloston\Desktop\SAAS FACTORY RECOPILACION\Personalized-SaaS-Factory\neural-network"
$LocalNN = Join-Path (Get-Location) "neural-network"

if (-not (Test-Path $LocalNN)) {
    Write-Host "❌ No local neural-network found in this project." -ForegroundColor Red
    exit
}

Write-Host "🧬 Syncing local knowledge to Master Factory..." -ForegroundColor Cyan

# 1. Update Master Error Log
$LocalErrors = Get-Content (Join-Path $LocalNN "errors_log.md") -Raw
Add-Content -Path (Join-Path $MasterFactoryNN "errors_log.md") -Value "`n`n---`nSynced from Project: $(Split-Path (Get-Location) -Leaf)`n$LocalErrors"

# 2. Sync Learned Rules
# (Simple append for now, can be improved to merge)
$LocalRules = Get-Content (Join-Path $LocalNN "learned-rules.md") -Raw
Add-Content -Path (Join-Path $MasterFactoryNN "learned-rules.md") -Value "`n`n$LocalRules"

Write-Host "✅ Master Factory has been updated with new knowledge!" -ForegroundColor Green
