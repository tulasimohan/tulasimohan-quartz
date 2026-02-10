import os
import re

def get_title(summary_text):
    lines = summary_text.strip().split('\n')
    for line in lines:
        if line.startswith('## '):
            return line.strip()
    return None

# Define file paths
base_path = "/Users/tulasi/Library/CloudStorage/GoogleDrive-tulasimohanm@gmail.com/My Drive/Vaults/DS_LB/DSLB_wiki/"
tagged_file = os.path.join(base_path, "Summaries_tagged.md")
fixed_file = os.path.join(base_path, "full_summary_fixed.md")
output_file = os.path.join(base_path, "consolidated_summaries.md")

# Read the content of both files
with open(tagged_file, 'r') as f:
    summaries_tagged_content = f.read()

with open(fixed_file, 'r') as f:
    full_summary_fixed_content = f.read()

# Split the content into individual summaries using a more robust regex
summaries_tagged = re.split(r'\n---\n', summaries_tagged_content)
full_summary_fixed = re.split(r'\n---\n', full_summary_fixed_content)

# Use a dictionary to store unique summaries, with the title as the key
processed_summaries = {}

# First, process the summaries from Summaries_tagged.md
for summary in summaries_tagged:
    if summary.strip():
        title = get_title(summary)
        if title:
            processed_summaries[title] = summary.strip()

# Now, process the summaries from full_summary_fixed.md
for summary in full_summary_fixed:
    if summary.strip():
        title = get_title(summary)
        if title and title not in processed_summaries:
            # Add a neutral marker for consistency
            processed_summaries[title] = "- [ ]\n" + summary.strip()

# Combine the unique summaries back into a single string
final_content = "\n\n---\n\n".join(processed_summaries.values())

# Write the result to the consolidated file
with open(output_file, 'w') as f:
    f.write(final_content)

print(f"Consolidation complete. Total unique summaries processed: {len(processed_summaries)}")