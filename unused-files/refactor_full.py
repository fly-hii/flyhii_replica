import re

def full_refactor():
    with open("src/components/SolutionTemplate.js", "r") as f:
        content = f.read()

    # Capabilities Data
    content = re.sub(
        r'const capabilitiesData = \[[\s\S]*?\];',
        'const capabilitiesData = config.capabilities.items;',
        content
    )

    # Process Data
    content = re.sub(
        r'const processData = \[[\s\S]*?\];',
        'const processData = config.process.steps;',
        content
    )

    # Impact Data (the map loop)
    content = re.sub(
        r'\{\[\s*\{\s*v:\s*counts\.docs.*?\}\s*\]\.map',
        '{config.impact.items(counts).map',
        content
    )

    # Testimonials
    content = re.sub(
        r'\{\[\s*\{\s*q:\s*"We used to have.*?\}\s*\]\.map',
        '{config.testimonials.map',
        content
    )
    
    # KPI Cards
    content = re.sub(
        r'\{\[\s*\{\s*label:\s*"Docs Processed".*?\}\s*\]\.map',
        '{config.kpis.map',
        content
    )
    
    # ROI Calculator 
    content = content.replace("roiHrsSaved * 40", "roiHrsSaved * config.roi.hourlyRate")
    content = content.replace("299 * 12", "config.roi.softwareCost")
    content = content.replace("Math.round(((roiSavedMoney - (299 * 12)) / (299 * 12)) * 100)", "Math.round(((roiSavedMoney - config.roi.softwareCost) / config.roi.softwareCost) * 100)")
    
    with open("src/components/SolutionTemplate.js", "w") as f:
        f.write(content)

if __name__ == "__main__":
    full_refactor()
