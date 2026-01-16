# SaaS Factory Setup Script
# Usage: ./saas-factory-setup.ps1 -ProjectName "MyNewApp"

param (
    [string]$ProjectName = "New-SaaS-App"
)

$SourceDir = $PSScriptRoot
$FactoryRoot = Split-Path $SourceDir -Parent
$TargetDir = Join-Path (Get-Location) $ProjectName

Write-Host "🏭 Initializing SaaS Factory for project: $ProjectName..." -ForegroundColor Cyan

# 1. Create Project Directory
if (-not (Test-Path $TargetDir)) {
    New-Item -ItemType Directory -Path $TargetDir | Out-Null
    Write-Host "   ✅ Created directory: $TargetDir" -ForegroundColor Green
} else {
    Write-Host "   ⚠️ Directory already exists. Proceeding..." -ForegroundColor Yellow
}

# 2. Copy The Brain (GEMINI.md)
Copy-Item "$FactoryRoot\GEMINI.md" -Destination "$TargetDir\GEMINI.md"
Write-Host "   🧠 Installed The Brain (GEMINI.md)" -ForegroundColor Green

# 3. Copy Design Systems
$DesignDest = "$TargetDir\.gemini\design-systems"
New-Item -ItemType Directory -Path $DesignDest -Force | Out-Null
Copy-Item "$FactoryRoot\.gemini\design-systems\*" -Destination $DesignDest -Recurse
Write-Host "   🎨 Installed Design Systems" -ForegroundColor Green

# 4. Copy Blueprints (PRPs)
$PRPDest = "$TargetDir\.gemini\PRPs"
New-Item -ItemType Directory -Path $PRPDest -Force | Out-Null
Copy-Item "$FactoryRoot\.gemini\PRPs\*" -Destination $PRPDest -Recurse
Write-Host "   blueprint Installed Blueprints" -ForegroundColor Green

# 5. Copy MCP Config
Copy-Item "$FactoryRoot\factory-os\mcp.json" -Destination "$TargetDir\mcp.json"
Write-Host "   🔌 Wired up MCPs" -ForegroundColor Green

Write-Host "`n🚀 Factory Ready! To start:" -ForegroundColor Cyan
Write-Host "   cd $ProjectName"
Write-Host "   (Start your AI session and ask it to read GEMINI.md)"
