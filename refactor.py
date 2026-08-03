import re

def refactor_template():
    with open("src/components/SolutionTemplate.js", "r") as f:
        content = f.read()

    # 1. Change Component signature and remove "use client" if we keep it at top
    content = content.replace("export default function ETLProductPage() {", "export default function SolutionTemplate({ config }) {")
    
    # 2. Update the Brand Colors (B) object to use config.theme
    b_obj = """const B = {
  orange: config.theme.primary || "#FE7A27",
  orangeD: config.theme.primaryDark || "#E86A1A",
  orangeL: config.theme.primaryLight || "#FF9854",
  navy: "#0F172A", navyM: "#1E293B", navyL: "#334155", bg: "#F8FAFC",
  white: "#FFFFFF", border: "#E2E8F0", text1: "#0F172A", text2: "#475569", text3: "#94A3B8",
  green: "#059669", greenBg: "#ECFDF5", amber: "#B45309", amberBg: "#FFFBEB",
};"""
    content = re.sub(r'const B = \{[\s\S]*?amberBg: "#FFFBEB",\n\};', b_obj, content)

    # 3. Hero Section
    content = content.replace('"AI ETL Pipeline Agent"', "config.hero.badge")
    content = content.replace('"Turn Unstructured Documents into Structured Data Automatically"', "config.hero.title")
    content = content.replace('"Extract, validate, and load data from any format into your database — in under 3 seconds."', "config.hero.description")
    
    content = content.replace(
        '["Invoice Extraction", "Contract Analysis", "Id Verification", "Data Cleaning"]',
        "config.hero.checklist"
    )

    # 4. Process Section
    content = content.replace('"How It Works"', "config.process.title")
    
    # 5. Capabilities / Tabs Section
    content = content.replace('"Enterprise Capabilities"', "config.capabilities.title")

    # 6. ROI Calculator
    content = content.replace('"Calculate Your ROI"', "config.roi.title")
    content = content.replace('"Docs / Month"', 'config.roi.unitLabel || "Docs / Month"')
    content = content.replace('roiDocs * 12', "roiDocs * (config.roi.multiplier || 12)")
    content = content.replace('const manualHours = (roiDocs * 6) / 60;', 'const manualHours = (roiDocs * (config.roi.baseTime || 6)) / 60;')
    
    # 7. Impact Numbers
    content = content.replace('const targets = { docs: 1200000, acc: 99.2, saved: 85, clients: 340 };', 'const targets = config.impact.targets;')
    content = content.replace('counts.docs.toLocaleString() + "+"', 'counts.docs.toLocaleString() + (config.impact.labels[0].suffix || "+")')
    content = content.replace('counts.acc + "%"', 'counts.acc + (config.impact.labels[1].suffix || "%")')
    content = content.replace('counts.saved + "%"', 'counts.saved + (config.impact.labels[2].suffix || "%")')
    content = content.replace('counts.clients + "+"', 'counts.clients + (config.impact.labels[3].suffix || "+")')
    
    # 8. Contact Form
    content = content.replace('"Contact Us For More"', 'config.contact.heading')
    content = content.replace('"Contact More for the ETL Pipeline Agent For Project Quotation"', 'config.contact.subheading')
    
    # Write back
    with open("src/components/SolutionTemplate.js", "w") as f:
        f.write(content)

if __name__ == "__main__":
    refactor_template()
