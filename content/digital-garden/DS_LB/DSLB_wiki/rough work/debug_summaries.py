import os

# Define file paths
base_path = "/Users/tulasi/Library/CloudStorage/GoogleDrive-tulasimohanm@gmail.com/My Drive/Vaults/DS_LB/DSLB_wiki/"
tagged_file = os.path.join(base_path, "Summaries_tagged.md")

# Read the content of the file
with open(tagged_file, 'r') as f:
    summaries_tagged_content = f.read()

print(summaries_tagged_content[:1000])
