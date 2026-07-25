$ErrorActionPreference = "Stop"
$RestoreScript = Join-Path $HOME ".codex\codex-theme-creator\engine\windows\scripts\restore-theme-windows.ps1"

if (-not (Test-Path -LiteralPath $RestoreScript -PathType Leaf)) {
  throw "Codex Wallpaper Studio is not installed for this user."
}

& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $RestoreScript

