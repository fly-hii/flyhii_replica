import os
import glob

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    # Find Bhavya.png and replace its objectFit: 'cover'
    if 'Bhavya.png' in content:
        # Since it's within a style block, we can't just blindly replace all objectFit: 'cover'
        # Let's search for the image block and replace it.
        # However, the image block is pretty standard. We can just split by Bhavya.png
        parts = content.split('Bhavya.png"')
        if len(parts) > 1:
            for i in range(1, len(parts)):
                if "objectFit: 'cover'" in parts[i]:
                    # Replace only the first occurrence of objectFit: 'cover' after Bhavya.png
                    parts[i] = parts[i].replace("objectFit: 'cover'", "objectFit: 'contain'", 1)
        new_content = 'Bhavya.png"'.join(parts)
        
        if new_content != content:
            with open(filepath, 'w') as f:
                f.write(new_content)
            print(f"Updated {filepath}")

service_pages = glob.glob('/Users/aravindbontha/flyhii_website_2.0/src/app/services/**/*.js', recursive=True)
for page in service_pages:
    process_file(page)
