#!/bin/sh
#
# agents topic installer — link the doctrine sync tool. Run automatically by `script/install`
# and `bin/dot`. Idempotent.

set -e

mkdir -p "$HOME/.codex" "$HOME/.local/bin"
ln -sf "$HOME/.dotfiles/bin/agents-sync"  "$HOME/.local/bin/agents-sync"
"$HOME/.dotfiles/bin/agents-sync" --user
echo "  agents: linked ~/.local/bin/agents-sync, wrote ~/.codex/AGENTS.md"
