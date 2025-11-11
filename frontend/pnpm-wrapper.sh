#!/bin/bash

# Pnpm wrapper script to fix permissions and run commands
set -e

# Fix pnpm permissions if needed
if [ ! -x "/usr/local/bin/pnpm" ]; then
    echo "Fixing pnpm permissions..."
    chmod +x /usr/local/bin/pnpm 2>/dev/null || true
fi

# Try to use pnpm directly
if command -v pnpm >/dev/null 2>&1; then
    exec pnpm "$@"
else
    echo "Error: pnpm not found or not executable"
    exit 1
fi