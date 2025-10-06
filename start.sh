#!/bin/bash

# AI Screener Quick Start Script
# Run this to get the demo up and running quickly

echo "🚀 Starting AI Screener Demo Setup..."
echo ""

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16+ first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

echo "🎯 Starting development server on http://localhost:8080..."
echo ""
echo "📋 Quick Test Checklist:"
echo "  1. Browse candidates by tag (Select/Maybe/Reject)"
echo "  2. Click 'Send WA' on a candidate"
echo "  3. Confirm a time slot in the WA modal"
echo "  4. Click 'Run Call' on a scheduled candidate"
echo "  5. View AI score and accept suggestion"
echo "  6. Mark a candidate as 'Hired'"
echo "  7. Check the 'Hired' page and export CSV"
echo "  8. Use 'Reset' button to restore data"
echo ""
echo "Press Ctrl+C to stop the server"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

npm run dev
