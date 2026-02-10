#!/usr/bin/env python3
import re
from pathlib import Path

base_path = Path("/Users/tulasi/Library/CloudStorage/GoogleDrive-tulasimohanm@gmail.com/My Drive/Vaults/DS_LB/DSLB_wiki")

summaries_file = base_path / "Summaries_2_2.md"
titles_file = base_path / "rough work/titles.txt"
output_file = base_path / "Summaries_2_2_tagged.md"

# Load known titles (cleaned)
def clean_title(t):
    t = t.strip()
    t = re.sub(r"^📝\s*", "", t)          # remove leading notebook emoji
    t = re.sub(r"^\W+|\W+$", "", t)      # strip punctuation at ends
    return t.lower()

with open(titles_file, "r") as f:
    known_titles = {clean_title(line) for line in f if line.strip()}

# Read summaries
with open(summaries_file, "r") as f:
    lines = f.readlines()

output = []
current_title = None

for i, line in enumerate(lines):
    match = re.match(r"^##\s+(.*)", line)
    
    if match: 
        raw_title = match.group(1).strip()
        cleaned = clean_title(raw_title)

        # Check previous line to avoid duplicate tagging
        if not (output and ("🟩" in output[-1] or "🟥" in output[-1])):
            if cleaned in known_titles:
                output.append("- [x] 🟩 Read by Bruno\n")
            else:
                output.append("- [ ] 🟥\n")

        output.append(line)
    else:
        output.append(line)

# Write output
with open(output_file, "w") as f:
    f.writelines(output)

print(f"✅ Tagging complete! Output file → {output_file}")
