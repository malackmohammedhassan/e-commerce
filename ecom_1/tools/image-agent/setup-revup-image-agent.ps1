param(
  [string]$ProjectRoot = "E:\PROJECTS\e-commerce\ecom_1",
  [string]$PexelsApiKey = "",
  [string]$UnsplashAccessKey = "",
  [switch]$InstallDeps,
  [switch]$RunAgent,
  [int]$PerBoard = 6
)

$ErrorActionPreference = "Stop"

Write-Host "== REVUP image agent setup ==" -ForegroundColor Cyan
Write-Host "Project root: $ProjectRoot"

if (!(Test-Path $ProjectRoot)) {
  throw "Project root does not exist: $ProjectRoot"
}

$agentDir = Join-Path $ProjectRoot "tools\image-agent"
$referenceDir = Join-Path $ProjectRoot "public\_reference"
$docsDir = Join-Path $ProjectRoot "docs"

New-Item -ItemType Directory -Force -Path $agentDir | Out-Null
New-Item -ItemType Directory -Force -Path $referenceDir | Out-Null
New-Item -ItemType Directory -Force -Path $docsDir | Out-Null

$here = Split-Path -Parent $MyInvocation.MyCommand.Path
Copy-Item (Join-Path $here "search-and-download.mjs") (Join-Path $agentDir "search-and-download.mjs") -Force
Copy-Item (Join-Path $here "package.json") (Join-Path $agentDir "package.json") -Force
Copy-Item (Join-Path $here "README-REVUP-image-agent.md") (Join-Path $agentDir "README-REVUP-image-agent.md") -Force

$refFile = Join-Path $docsDir "image-sourcing-reference.md"
if (!(Test-Path $refFile)) {
  Write-Host "Reference file not found in project docs. Creating a placeholder path only." -ForegroundColor Yellow
}

Push-Location $agentDir
try {
  if ($InstallDeps) {
    Write-Host "Installing npm dependencies..." -ForegroundColor Green
    npm install
  }

  if ($PexelsApiKey) {
    $env:PEXELS_API_KEY = $PexelsApiKey
    Write-Host "PEXELS_API_KEY set for this session." -ForegroundColor Green
  }

  if ($UnsplashAccessKey) {
    $env:UNSPLASH_ACCESS_KEY = $UnsplashAccessKey
    Write-Host "UNSPLASH_ACCESS_KEY set for this session." -ForegroundColor Green
  }

  if ($RunAgent) {
    Write-Host "Running agent..." -ForegroundColor Green
    node .\search-and-download.mjs --project-root "$ProjectRoot" --reference-md "$refFile" --per-board $PerBoard
  } else {
    Write-Host "Agent files copied successfully." -ForegroundColor Green
    Write-Host "Next commands:" -ForegroundColor Cyan
    Write-Host "  cd `"$agentDir`""
    Write-Host "  npm install"
    Write-Host "  `$env:PEXELS_API_KEY='your_key'"
    Write-Host "  node .\search-and-download.mjs --project-root `"$ProjectRoot`" --reference-md `"$refFile`" --per-board $PerBoard"
  }
}
finally {
  Pop-Location
}
