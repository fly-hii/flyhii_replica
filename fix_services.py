import os
import re

directory = 'src/app/services'

replacements = {
    'text-white': 'text-dark',
    'text-light': 'text-secondary',
    'bg-glass-dark': 'bg-white shadow-sm border',
    'flyhii-dark-section': 'bg-light',
    'var(--flyhii-dark)': 'var(--background-color)',
    'rgba(255, 255, 255, 0.04)': 'rgba(0, 0, 0, 0.02)',
    'rgba(255, 255, 255, 0.08)': 'rgba(0, 0, 0, 0.05)',
    'rgba(255, 255, 255, 0.03)': 'rgba(0, 0, 0, 0.02)',
    'border: "1px solid rgba(255, 122, 0, 0.2)"': 'border: "1px solid rgba(0, 0, 0, 0.05)"'
}

for root, _, files in os.walk(directory):
    for file in files:
        if file.endswith('.js'):
            filepath = os.path.join(root, file)
            with open(filepath, 'r') as f:
                content = f.read()
            
            original = content
            for old, new in replacements.items():
                content = content.replace(old, new)
                
            if original != content:
                with open(filepath, 'w') as f:
                    f.write(content)
                print(f"Updated {filepath}")

