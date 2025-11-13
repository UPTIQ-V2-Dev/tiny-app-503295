#!/bin/bash

# Install pnpm using npm
echo "Installing pnpm..."
npm install -g pnpm@10.14.0

# Check if installation was successful
if command -v pnpm &> /dev/null; then
    echo "pnpm installed successfully"
    pnpm --version
    
    # Generate Prisma client
    echo "Generating Prisma client..."
    pnpm db:generate
    
    # Run typecheck
    echo "Running typecheck..."
    pnpm typecheck
else
    echo "pnpm installation failed"
    exit 1
fi