import os

directory = 'src/app/services'

for root, _, files in os.walk(directory):
    for file in files:
        if file.endswith('.js'):
            filepath = os.path.join(root, file)
            with open(filepath, 'r') as f:
                content = f.read()
            
            original = content
            content = content.replace('.bg-white shadow-sm border {', '.feature-item {')
            content = content.replace('.bg-white shadow-sm border:hover {', '.feature-item:hover {')
            # Fix the hovering color for service links to primary
            content = content.replace('.service-link:hover {\n          color: #fff;\n        }', '.service-link:hover {\n          color: var(--accent-color);\n        }')
            
            if original != content:
                with open(filepath, 'w') as f:
                    f.write(content)
                print(f"Fixed CSS in {filepath}")

