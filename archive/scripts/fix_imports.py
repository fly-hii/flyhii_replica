import os

directories = ["src/app/services", "src/app/solutions"]
import_statement = 'import KickOffSection from "@/components/KickOffSection";\n'

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    if import_statement not in content:
        return

    # Remove all occurrences of the import statement
    new_content = content.replace(import_statement, '')

    # Add it to the top correctly
    if '"use client";' in new_content:
        new_content = new_content.replace('"use client";', '"use client";\n' + import_statement, 1)
    else:
        new_content = import_statement + new_content

    with open(filepath, 'w') as f:
        f.write(new_content)
    
    print(f"Fixed import in: {filepath}")

for d in directories:
    for root, dirs, files in os.walk(d):
        for file in files:
            if file == "page.js":
                process_file(os.path.join(root, file))
