#!/bin/bash
# Setup script to fix pnpm permissions and install dependencies

set -e

echo "🔧 Setting up React app..."

# Function to fix pnpm permissions
fix_pnpm_permissions() {
    echo "📝 Fixing pnpm permissions..."
    
    # Try multiple common pnpm locations
    PNPM_LOCATIONS=(
        "/usr/local/bin/pnpm"
        "/usr/bin/pnpm" 
        "/bin/pnpm"
        "$(which pnpm 2>/dev/null || echo '')"
    )
    
    for location in "${PNPM_LOCATIONS[@]}"; do
        if [ -n "$location" ] && [ -f "$location" ]; then
            echo "Found pnpm at: $location"
            chmod +x "$location" 2>/dev/null || {
                echo "⚠️  Could not fix permissions for $location (may need sudo)"
                continue
            }
            echo "✅ Fixed permissions for $location"
            return 0
        fi
    done
    
    echo "❌ Could not find pnpm executable"
    return 1
}

# Function to test pnpm
test_pnpm() {
    echo "🧪 Testing pnpm..."
    if pnpm --version >/dev/null 2>&1; then
        echo "✅ pnpm is working!"
        pnpm --version
        return 0
    else
        echo "❌ pnpm is not working"
        return 1
    fi
}

# Function to install dependencies
install_dependencies() {
    echo "📦 Installing dependencies..."
    if pnpm install; then
        echo "✅ Dependencies installed successfully!"
        return 0
    else
        echo "❌ Failed to install dependencies"
        return 1
    fi
}

# Function to build the project
build_project() {
    echo "🏗️  Building project..."
    if pnpm build; then
        echo "✅ Build successful!"
        return 0
    else
        echo "❌ Build failed"
        return 1
    fi
}

# Main execution
echo "Starting setup process..."

# Step 1: Fix permissions
if fix_pnpm_permissions; then
    echo "✅ Permissions fixed"
else
    echo "⚠️  Permission fix failed, trying to continue..."
fi

# Step 2: Test pnpm
if test_pnpm; then
    echo "✅ pnpm test passed"
else
    echo "❌ pnpm test failed, aborting..."
    exit 1
fi

# Step 3: Install dependencies
if install_dependencies; then
    echo "✅ Dependencies installed"
else
    echo "❌ Dependency installation failed, aborting..."
    exit 1
fi

# Step 4: Build project
if build_project; then
    echo "✅ Build completed successfully!"
else
    echo "❌ Build failed"
    exit 1
fi

echo "🎉 Setup completed successfully!"
echo ""
echo "You can now run:"
echo "  pnpm dev    - Start development server"
echo "  pnpm build  - Build for production"
echo "  pnpm preview - Preview production build"