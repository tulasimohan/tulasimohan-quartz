#!/bin/bash

# Configuration
# Source Paths
PERSONAL_VAULT="/Users/tulasi/Library/CloudStorage/GoogleDrive-tulasimohanm@gmail.com/My Drive/Vaults/Personal vault"
DSLB_VAULT="/Users/tulasi/Library/CloudStorage/GoogleDrive-tulasimohanm@gmail.com/My Drive/Vaults/DS_LB"

# Destination Paths
# We sync to content/digital-garden
DEST_PERSONAL="content/digital-garden/Personal"
DEST_DSLB="content/digital-garden/DS_LB"

# Ensure destination directories exist
mkdir -p "$DEST_PERSONAL"
mkdir -p "$DEST_DSLB"

echo "==========================================="
echo "Syncing DS_LB Vault..."
echo "==========================================="

rsync -av --delete \
    --exclude "Daily note/" \
    --exclude "backup_DS_LB.zip" \
    --exclude ".obsidian/" \
    --exclude ".DS_Store" \
    --exclude ".git/" \
    "$DSLB_VAULT/" "$DEST_DSLB/"

echo "-------------------------------------------"
echo "DS_LB Sync Complete."
echo "-------------------------------------------"


echo "==========================================="
echo "Syncing Personal Vault (Selected Folders)..."
echo "==========================================="

# Sync specific folders from Personal Vault to content/digital-garden/Personal
# We use --include for the folders we want and --exclude='*' for everything else at the root level, 
# BUT rsync include/exclude logic can be tricky.
# A safer/simpler approach for specific folders is multiple rsync commands or a specific include list.

# Let's try syncing the specific folders explicitly to ensure we don't accidentally get private stuff.

FOLDERS_TO_SYNC=("ML" "Paper_Summaries" "Demaine DS" "Oded Goldreich")
FILES_TO_SYNC=("The Tree Evaluation Problem.md")

for folder in "${FOLDERS_TO_SYNC[@]}"; do
    echo "Syncing folder: $folder"
    if [ -d "$PERSONAL_VAULT/$folder" ]; then
        rsync -av --delete \
            --exclude ".obsidian/" \
            --exclude ".DS_Store" \
            "$PERSONAL_VAULT/$folder" "$DEST_PERSONAL/"
    else
        echo "WARNING: Folder '$folder' not found in Personal Vault"
    fi
done

for file in "${FILES_TO_SYNC[@]}"; do
    echo "Syncing file: $file"
    if [ -f "$PERSONAL_VAULT/$file" ]; then
        cp "$PERSONAL_VAULT/$file" "$DEST_PERSONAL/"
    else
        echo "WARNING: File '$file' not found in Personal Vault"
    fi
done

echo "-------------------------------------------"
echo "Personal Vault Sync Complete."
echo "-------------------------------------------"
echo "Done!"
