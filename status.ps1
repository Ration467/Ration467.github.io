$ErrorActionPreference = "Stop"
try {
  $health = Invoke-RestMethod -Uri "http://127.0.0.1:4173/health" -TimeoutSec 3
  if ($health.service -ne "heyufan-portfolio") { throw "Another service is using this port." }
  Write-Host "ONLINE  http://127.0.0.1:4173/"
  Write-Host "Mode: $($health.mode)"
  Write-Host "Started: $($health.startedAt)"
  Write-Host "Uptime: $($health.uptimeSeconds) seconds"
} catch {
  Write-Host "OFFLINE  $($_.Exception.Message)"
  exit 1
}
