$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot

$ftp = Join-Path $root 'Download Ftp'
$backend = Join-Path $root 'backend'
$frontend = Join-Path $root 'frontend'

Write-Host "Building frontend..."
Push-Location $frontend
npm run build
Pop-Location

Write-Host "Syncing backend source..."
robocopy $backend $ftp /MIR /XD node_modules public /NFL /NDL /NJH /NJS /nc /ns /np | Out-Null

Write-Host "Copying frontend dist to Download Ftp\public..."
$dist = Join-Path $frontend 'dist'
$public = Join-Path $ftp 'public'
if (Test-Path $public) { Remove-Item $public -Recurse -Force }
New-Item -ItemType Directory -Path $public | Out-Null
robocopy $dist $public /E /NFL /NDL /NJH /NJS /nc /ns /np | Out-Null

Write-Host "Copying safe web.config..."
Copy-Item (Join-Path $ftp 'web.config') (Join-Path $root 'web.config') -Force

Write-Host "Done. Upload entire '$ftp' folder to Plesk (see DEPLOY-PLESK.txt)."