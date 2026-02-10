#!/bin/bash

# Publish script for Quartz 4
echo "🚀 Building Quartz site..."
npx quartz build

echo "✅ Build complete. Starting local preview..."
npx quartz build --serve --port 8080
