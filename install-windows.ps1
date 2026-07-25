param(
  [ValidateSet(
    "theme-autumn-retreat",
    "theme-coastal-studio",
    "theme-lamborghini-night",
    "theme-observatory-night"
  )]
  [string]$ThemeId = "theme-autumn-retreat",
  [switch]$NoActivate
)

$ErrorActionPreference = "Stop"
$PackageRoot = Split-Path $MyInvocation.MyCommand.Path -Parent
$CreatorRoot = Join-Path $HOME ".codex\codex-theme-creator"
$EngineSource = Join-Path $PackageRoot "runtime\engine"
$ThemesSource = Join-Path $PackageRoot "theme-packages"
$ThemesRoot = Join-Path $env:APPDATA "CodexDreamSkinStudio\themes"

if (-not (Test-Path -LiteralPath $EngineSource -PathType Container)) {
  throw "The packaged theme engine is missing. Download the complete Windows release ZIP."
}

New-Item -ItemType Directory -Force -Path $CreatorRoot, $ThemesRoot | Out-Null
Copy-Item -LiteralPath $EngineSource -Destination $CreatorRoot -Recurse -Force

$themeMap = @{
  "theme-autumn-retreat"   = "autumn-retreat"
  "theme-coastal-studio"   = "coastal-studio"
  "theme-lamborghini-night" = "lamborghini-night"
  "theme-observatory-night" = "observatory-night"
}

foreach ($entry in $themeMap.GetEnumerator()) {
  $source = Join-Path $ThemesSource $entry.Value
  $destination = Join-Path $ThemesRoot $entry.Key
  if (-not (Test-Path -LiteralPath (Join-Path $source "theme.json") -PathType Leaf)) {
    throw "Theme metadata is missing: $($entry.Value)"
  }
  if (-not (Test-Path -LiteralPath (Join-Path $source "background.png") -PathType Leaf)) {
    throw "Theme background is missing: $($entry.Value)"
  }
  New-Item -ItemType Directory -Force -Path $destination | Out-Null
  Copy-Item -LiteralPath (Join-Path $source "theme.json") -Destination $destination -Force
  Copy-Item -LiteralPath (Join-Path $source "background.png") -Destination $destination -Force
}

Write-Host "Installed four Codex themes to $ThemesRoot" -ForegroundColor Green

if ($NoActivate) {
  Write-Host "Installation complete. Activation was skipped."
  exit 0
}

$switchScript = Join-Path $CreatorRoot "engine\windows\scripts\switch-theme-windows.ps1"
if (-not (Test-Path -LiteralPath $switchScript -PathType Leaf)) {
  throw "The Windows switcher is missing after installation."
}

& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $switchScript -ThemeId $ThemeId
Write-Host "Active Codex theme: $ThemeId" -ForegroundColor Cyan

