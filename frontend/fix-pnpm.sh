#!/bin/bash

# Fix pnpm permission issue
echo "Fixing pnpm permissions..."

# Check if pnpm exists
if [ -f "/usr/local/bin/pnpm" ]; then
    echo "Found pnpm at /usr/local/bin/pnpm"
    chmod +x /usr/local/bin/pnpm
    echo "Fixed permissions for pnpm"
else
    echo "pnpm not found at expected location"
    echo "Checking other locations..."
    which pnpm
fi

# Test if pnpm works now
echo "Testing pnpm..."
pnpm --version

echo "Running pnpm install..."
pnpm install

echo "Running pnpm build..."
pnpm build