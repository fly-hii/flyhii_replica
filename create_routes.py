import os

routes = [
  "enterprise-strategy-agent",
  "recruitment-agent",
  "call-center-voice-agent",
  "law-agent",
  "edi-agent",
  "aqua-agent",
  "trade-agent",
  "fleet-management",
  "rnd",
  "ocean-management",
  "real-estate",
  "banking",
  "healthcare",
  "insurance",
  "energy-intelligence"
]

page_template = """import SolutionTemplate from "@/components/SolutionTemplate";
import solutionsData from "@/data/solutionsData";

export default function Page() {
  const config = solutionsData["{route}"];
  return <SolutionTemplate config={config} />;
}
"""

def create_routes():
    base_dir = "src/app/solutions"
    
    for route in routes:
        dir_path = os.path.join(base_dir, route)
        os.makedirs(dir_path, exist_ok=True)
        
        file_path = os.path.join(dir_path, "page.js")
        with open(file_path, "w") as f:
            f.write(page_template.replace("{route}", route))
            
    print("Created all 15 routes.")

if __name__ == "__main__":
    create_routes()
