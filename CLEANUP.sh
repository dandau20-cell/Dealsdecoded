#!/bin/bash
# Run this from Terminal to fix the conflicting dynamic route directories
# before running npm install && npm run build

cd ~/Desktop/DealsDecoded

echo "Removing conflicting dynamic route directories..."
rm -rf "src/app/[category]"
rm -rf "src/app/[slug]"
rm -rf "src/app/test-new-dir"
echo "Done. Now run: npm install && npm run build"
