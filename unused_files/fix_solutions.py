import os
import glob

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    new_content = content

    # 1. Add isAutoPlay state
    if "const [isAutoPlay, setIsAutoPlay] = useState(true);" not in new_content:
        # Find a good place to insert it, like after const [step, setStep] = useState(0);
        new_content = new_content.replace(
            "const [step, setStep] = useState(0);",
            "const [step, setStep] = useState(0);\n  const [isAutoPlay, setIsAutoPlay] = useState(true);"
        )

    # 2. Modify Auto-advance useEffect
    if "if (!isAutoPlay) return;" not in new_content:
        new_content = new_content.replace(
            "// Auto-advance through the pipeline steps\n  useEffect(() => {\n    let t;",
            "// Auto-advance through the pipeline steps\n  useEffect(() => {\n    if (!isAutoPlay) return;\n    let t;"
        )

    # 3. Modify tab clicks
    new_content = new_content.replace(
        "onClick={() => { setTab(key);",
        "onClick={() => { setIsAutoPlay(false); setTab(key);"
    )

    # 4. Modify step clicks
    new_content = new_content.replace(
        "onClick={() => { setStep(btn.s);",
        "onClick={() => { setIsAutoPlay(false); setStep(btn.s);"
    )
    
    # 5. Modify setStep(1) and setStep(3) button clicks
    new_content = new_content.replace(
        "onClick={() => setStep(1)}",
        "onClick={() => { setIsAutoPlay(false); setStep(1); }}"
    )
    new_content = new_content.replace(
        "onClick={() => setStep(3)}",
        "onClick={() => { setIsAutoPlay(false); setStep(3); }}"
    )

    if new_content != content:
        with open(filepath, 'w') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

solution_pages = glob.glob('/Users/aravindbontha/flyhii_website_2.0/src/app/solutions/**/*.js', recursive=True)
for page in solution_pages:
    process_file(page)
