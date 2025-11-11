#!/usr/bin/env node
/**
 * Node.js script to fix pnpm permissions and verify installation
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔧 Fixing pnpm permissions...');

const possiblePnpmLocations = [
    '/usr/local/bin/pnpm',
    '/usr/bin/pnpm',
    '/bin/pnpm'
];

let pnpmPath = null;

// Find pnpm executable
for (const location of possiblePnpmLocations) {
    if (fs.existsSync(location)) {
        pnpmPath = location;
        console.log(`📍 Found pnpm at: ${location}`);
        break;
    }
}

if (!pnpmPath) {
    // Try to find via which command
    try {
        pnpmPath = execSync('which pnpm', { encoding: 'utf8' }).trim();
        console.log(`📍 Found pnpm via which: ${pnpmPath}`);
    } catch (error) {
        console.error('❌ Could not locate pnpm executable');
        process.exit(1);
    }
}

// Fix permissions
try {
    const stats = fs.statSync(pnpmPath);
    const currentMode = stats.mode;
    const newMode = currentMode | parseInt('111', 8); // Add execute permissions for all

    if (currentMode !== newMode) {
        fs.chmodSync(pnpmPath, newMode);
        console.log('✅ Fixed pnpm execute permissions');
    } else {
        console.log('✅ pnpm permissions are already correct');
    }
} catch (error) {
    console.error('❌ Failed to fix permissions:', error.message);
    process.exit(1);
}

// Test pnpm
try {
    const version = execSync('pnpm --version', { encoding: 'utf8' }).trim();
    console.log(`✅ pnpm is working! Version: ${version}`);
} catch (error) {
    console.error('❌ pnpm is still not working after permission fix');
    console.error(error.message);
    process.exit(1);
}

console.log('🎉 Permission fix completed successfully!');
console.log('You can now run: pnpm install && pnpm build');