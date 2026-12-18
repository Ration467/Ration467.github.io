$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$healthUrl = "http://127.0.0.1:4173/health"
$siteUrl = "http://127.0.0.1:4173/"

function Test-PortfolioServer {
  try {
    $response = Invoke-RestMethod -Uri $healthUrl -TimeoutSec 2
    return $response.ok -eq $true -and $response.service -eq "heyufan-portfolio"
  } catch {
    return $false
  }
}

if (-not (Test-PortfolioServer)) {
  $vbs = Join-Path $projectRoot "launch-hidden.vbs"
  Start-Process -FilePath "$env:SystemRoot\System32\wscript.exe" -ArgumentList "`"$vbs`"" -WorkingDirectory $projectRoot -WindowStyle Hidden
  for ($attempt = 0; $attempt -lt 30; $attempt++) {
    Start-Sleep -Milliseconds 300
    if (Test-PortfolioServer) { break }
  }
}

if (Test-PortfolioServer) {
  Write-Host "Portfolio is ready: $siteUrl"
  Start-Process $siteUrl
} else {
  Write-Error "Portfolio failed to start. Check runtime\server.log."
  exit 1
}
