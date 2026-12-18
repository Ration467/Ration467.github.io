$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$startup = [Environment]::GetFolderPath("Startup")
$shortcutPath = Join-Path $startup "HeyufanPortfolio.lnk"
if (Test-Path -LiteralPath $shortcutPath) {
  Remove-Item -LiteralPath $shortcutPath -Force
  Write-Host "Autostart shortcut removed. The current server was left running."
} else {
  Write-Host "No autostart shortcut was installed."
}
