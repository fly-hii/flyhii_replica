import os
import re

directories = ["src/app/services", "src/app/solutions"]
import_statement = 'import KickOffSection from "@/components/KickOffSection";\n'

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    # If it already imports KickOffSection, skip to avoid double processing
    if 'import KickOffSection' in content:
        print(f"Skipping (already processed): {filepath}")
        return

    kickoff_pattern = re.compile(r'<section className="kick-off-custom-section.*?</section>', re.DOTALL)
    match = kickoff_pattern.search(content)

    new_content = content

    if match:
        title_match = re.search(r'<h2[^>]*>(.*?)</h2>', match.group(0), re.DOTALL)
        title = "Kick off your project in 2-4 weeks."
        if title_match:
            title = title_match.group(1).strip()
            
        replacement = f'<KickOffSection title="{title}" />'
        new_content = kickoff_pattern.sub(replacement, new_content)
    else:
        injection = '\n      <KickOffSection title="Kick off your project in 2-4 weeks." />\n'
        
        # Look for </...> or </> followed by ); and } at the end of the file.
        # We can also just search for `\n  );\n}` or `\n    );\n}` from the end
        last_return_closing = re.compile(r'(</[a-zA-Z0-9]*>\s*\)\s*;\s*\n?\s*\}\s*)$')
        
        if last_return_closing.search(new_content):
            new_content = last_return_closing.sub(lambda m: injection + m.group(1), new_content)
        else:
            # Maybe it doesn't end with </...>, let's just find the last `);` before `}`
            fallback_pattern = re.compile(r'(\)\s*;\s*\n?\s*\}\s*)$')
            if fallback_pattern.search(new_content):
                new_content = fallback_pattern.sub(lambda m: injection + m.group(1), new_content)
            else:
                print(f"Warning: Could not automatically inject into {filepath}. Please review manually.")
                return

    if 'import ' in new_content:
        last_import_index = new_content.rfind('import ')
        end_of_last_import = new_content.find('\n', last_import_index) + 1
        new_content = new_content[:end_of_last_import] + import_statement + new_content[end_of_last_import:]
    else:
        if '"use client";' in new_content:
            new_content = new_content.replace('"use client";', '"use client";\n' + import_statement)
        else:
            new_content = import_statement + new_content

    with open(filepath, 'w') as f:
        f.write(new_content)
    
    print(f"Processed: {filepath}")

for d in directories:
    for root, dirs, files in os.walk(d):
        for file in files:
            if file == "page.js":
                process_file(os.path.join(root, file))
