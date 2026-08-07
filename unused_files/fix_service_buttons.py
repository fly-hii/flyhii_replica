import glob

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    # We need to replace:
    # <Link href="/#contact" className="btn text-white fw-bold px-5 py-3 rounded-pill shadow-sm border-0" style={{ backgroundColor: '#10B981', fontSize: '1.05rem' }}>
    #   Speak With Our Team
    # </Link>
    # with:
    # <a href="#" onClick={(e) => { e.preventDefault(); setShowContact(true); }} className="btn text-white fw-bold px-5 py-3 rounded-pill shadow-sm border-0" style={{ backgroundColor: '#10B981', fontSize: '1.05rem' }}>
    #   Speak With Our Team
    # </a>

    new_content = content
    if 'Speak With Our Team' in content and '<Link href="/#contact"' in content:
        # Instead of strict string replacement which can fail on formatting, let's replace the specific <Link> that contains the button.
        lines = content.split('\n')
        for i, line in enumerate(lines):
            if 'Speak With Our Team' in line:
                # check previous line
                if i > 0 and '<Link href="/#contact"' in lines[i-1]:
                    lines[i-1] = lines[i-1].replace('<Link href="/#contact"', '<a href="#" onClick={(e) => { e.preventDefault(); setShowContact(true); }}')
                # check next line for </Link>
                if i < len(lines)-1 and '</Link>' in lines[i+1]:
                    lines[i+1] = lines[i+1].replace('</Link>', '</a>')
        new_content = '\n'.join(lines)

    if new_content != content:
        with open(filepath, 'w') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

service_pages = glob.glob('/Users/aravindbontha/flyhii_website_2.0/src/app/services/**/*.js', recursive=True)
for page in service_pages:
    process_file(page)
