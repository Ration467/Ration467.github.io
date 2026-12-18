$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$startup = [Environment]::GetFolderPath("Startup")
$shortcutPath = Join-Path $startup "HeyufanPortfolio.lnk"
$wshShell = New-Object -ComObject WScript.Shell
$shortcut = $wshShell.CreateShortcut($shortcutPath)
$shortcut.TargetPath = "$env:SystemRoot\System32\wscript.exe"
$shortcut.Arguments = "`"$(Join-Path $projectRoot 'launch-hidden.vbs')`""
$shortcut.WorkingDirectory = $projectRoot
$shortcut.WindowStyle = 7
$shortcut.Description = "Heyufan portfolio local production server"
$shortcut.Save()

try {
  $health = Invoke-RestMethod -Uri "http://127.0.0.1:4173/health" -TimeoutSec 2
  if ($health.service -ne "heyufan-portfolio") { throw "Port occupied." }
} catch {
  Start-Process -FilePath "$env:SystemRoot\System32\wscript.exe" -ArgumentList "`"$(Join-Path $projectRoot 'launch-hidden.vbs')`"" -WorkingDirectory $projectRoot -WindowStyle Hidden
  Start-Sleep -Seconds 2
}

Write-Host "Autostart installed: $shortcutPath"
& (Join-Path $projectRoot "status.ps1")
