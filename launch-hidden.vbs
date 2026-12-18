Option Explicit
Dim shell, fileSystem, projectRoot, daemonScript, command
Set shell = CreateObject("WScript.Shell")
Set fileSystem = CreateObject("Scripting.FileSystemObject")
projectRoot = fileSystem.GetParentFolderName(WScript.ScriptFullName)
daemonScript = projectRoot & "\daemon.ps1"
shell.CurrentDirectory = projectRoot
command = "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File """ & daemonScript & """"
shell.Run command, 0, False
