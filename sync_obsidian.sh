#!/bin/bash

# Sync script for Obsidian
if [ -z "$1" ]; then
    echo "Usage: ./sync_obsidian.sh /path/to/your/obsidian/folder"
    exit 1
fi

OBSIDIAN_PATH="$1"
TARGET_NAME=$(basename "$OBSIDIAN_PATH")

echo "🔗 Symlinking Obsidian folder '$TARGET_NAME' to Quartz content..."
ln -s "$OBSIDIAN_PATH" "content/$TARGET_NAME"

echo "✅ Done! Your Obsidian notes from '$TARGET_NAME' are now part of the Quartz project."
echo "Run ./publish.sh to see the changes."
