$ErrorActionPreference = "Continue"
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$node = Join-Path $projectRoot "runtime\node\node.exe"
$server = Join-Path $projectRoot "server.mjs"
$log = Join-Path $projectRoot "runtime\server.log"
$mutexName = "Local\HeyufanPortfolioDaemon_v1"
$created = $false
$daemonMutex = [System.Threading.Mutex]::new($true, $mutexName, [ref]$created)

if (-not $created) {
  exit 0
}

Set-Location -LiteralPath $projectRoot
while ($true) {
  if ((Test-Path -LiteralPath $log) -and ((Get-Item -LiteralPath $log).Length -gt 2MB)) {
    Move-Item -LiteralPath $log -Destination "$log.old" -Force
  }
  "[$(Get-Date -Format o)] Starting production server" | Add-Content -LiteralPath $log -Encoding UTF8
  & $node $server *>> $log
  "[$(Get-Date -Format o)] Server stopped; restarting in 3 seconds" | Add-Content -LiteralPath $log -Encoding UTF8
  Start-Sleep -Seconds 3
}
