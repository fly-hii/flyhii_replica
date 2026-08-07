import os

BLANK_TEMPLATE = """"use client";

export default function ServicePage() {
  return (
    <div className="container text-center py-5" style={{ minHeight: "50vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <h2 className="text-secondary">Building New Design...</h2>
    </div>
  );
}
"""

pages = [
    "src/app/services/ai-development/ai-product-development/page.js",
    "src/app/services/product-development/page.js",
    "src/app/services/enterprise-solutions/page.js",
    "src/app/services/cloud-devops/cloud-devops/page.js",
    "src/app/services/ai-automation-rpa/page.js",
    "src/app/services/reserach-innovation/research-innovation/page.js"
]

for p in pages:
    if os.path.exists(p):
        with open(p, "w") as f:
            f.write(BLANK_TEMPLATE)
        print(f"Cleared {p}")
