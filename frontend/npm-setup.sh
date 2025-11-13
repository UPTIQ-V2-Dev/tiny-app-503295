#!/bin/bash
# NPM Setup Script - Alternative to pnpm
set -e

echo "🔧 Setting up React app with npm..."

# Function to install dependencies
install_dependencies() {
    echo "📦 Installing dependencies with npm..."
    if npm install; then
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
    if npm run build; then
        echo "✅ Build successful!"
        return 0
    else
        echo "❌ Build failed"
        return 1
    fi
}

# Function to run linting
lint_project() {
    echo "🔍 Running ESLint..."
    if npm run eslint; then
        echo "✅ Linting passed!"
        return 0
    else
        echo "⚠️  Linting issues found"
        return 1
    fi
}

# Main execution
echo "Starting npm setup process..."

# Step 1: Install dependencies
if install_dependencies; then
    echo "✅ Dependencies installed"
else
    echo "❌ Dependency installation failed, aborting..."
    exit 1
fi

# Step 2: Build project
if build_project; then
    echo "✅ Build completed successfully!"
else
    echo "❌ Build failed"
    exit 1
fi

# Step 3: Run linting (optional)
if lint_project; then
    echo "✅ Linting completed!"
else
    echo "⚠️  Linting had issues but continuing..."
fi

echo "🎉 Setup completed successfully with npm!"
echo ""
echo "You can now run:"
echo "  npm run dev     - Start development server"
echo "  npm run build   - Build for production"
echo "  npm run preview - Preview production build"
echo "  npm run eslint  - Run linting"
echo ""
echo "The login page and authentication system are ready!"