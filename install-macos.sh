#!/bin/bash

set -euo pipefail

PACKAGE_ROOT="$(cd "$(dirname "$0")" && pwd -P)"
MAC_ENGINE="$PACKAGE_ROOT/runtime/engine/macos"
DEFAULT_THEME="${1:-preset-autumn-retreat}"

case "$DEFAULT_THEME" in
  preset-autumn-retreat|preset-coastal-studio|preset-lamborghini-night|preset-observatory-night) ;;
  *) printf 'Unknown theme: %s\n' "$DEFAULT_THEME" >&2; exit 1 ;;
esac

[ -x "$MAC_ENGINE/scripts/install-dream-skin-macos.sh" ] \
  || { printf 'The packaged macOS theme engine is missing.\n' >&2; exit 1; }

printf 'Close Codex before continuing. Press Return when Codex is closed...'
IFS= read -r _

"$MAC_ENGINE/scripts/install-dream-skin-macos.sh" --no-launch
"$HOME/.codex/codex-dream-skin-studio/scripts/switch-theme-macos.sh" --id "$DEFAULT_THEME"

printf 'Installed and activated %s.\n' "$DEFAULT_THEME"

