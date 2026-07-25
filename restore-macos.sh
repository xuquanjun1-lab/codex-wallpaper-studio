#!/bin/bash

set -euo pipefail

RESTORE="$HOME/.codex/codex-dream-skin-studio/scripts/restore-dream-skin-macos.sh"
[ -x "$RESTORE" ] || { printf 'Codex Wallpaper Studio is not installed.\n' >&2; exit 1; }
exec "$RESTORE" --restore-base-theme --restart-codex

