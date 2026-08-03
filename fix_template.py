import re

def fix_template():
    with open("src/components/SolutionTemplate.js", "r") as f:
        content = f.read()

    # The mapping block in SolutionTemplate.js looks like:
    # {config.impact.items(counts).map((item, i) => (
    #   <div key={i} ...
    #     <i className={`bi ${item.icon}`} ... />
    #     <div style={{...}}>{item.v}</div>
    #     <div style={{...}}>{item.l}</div>
    #     <div style={{...}}>{item.s}</div>
    
    # Let's replace the whole impact mapping section using regex
    
    old_mapping = r'\{config\.impact\.items\(counts\)\.map\(\(item, i\) => \(\s*<div key=\{i\}[^>]*>\s*<i className=\{`bi \$\{item\.icon\}`\}[^>]* />\s*<div[^>]*>\{item\.v\}</div>\s*<div[^>]*>\{item\.l\}</div>\s*<div[^>]*>\{item\.s\}</div>\s*</div>\s*\)\)\}'
    
    new_mapping = """{config.impact.items.map((item, i) => {
                let v = "";
                if (i === 0) {
                  let d = counts.docs;
                  if (d >= 1000000) { d = (d/1000000).toFixed(1); }
                  else if (d >= 1000) { d = Math.round(d/1000); }
                  else { d = d.toLocaleString(); }
                  v = (config.impact.prefix || "") + d + (config.impact.labels[0].suffix || "");
                } else if (i === 1) { v = counts.acc + (config.impact.labels[1].suffix || ""); }
                else if (i === 2) { v = (config.impact.prefix3 || "") + counts.saved + (config.impact.labels[2].suffix || ""); }
                else if (i === 3) { v = counts.clients + (config.impact.labels[3].suffix || ""); }
                
                return (
                  <div key={i} className="impact-card" style={{ padding: "36px 24px", textAlign: "center", borderRight: i < 3 ? `1px solid ${B.border}` : "none" }}>
                    <i className={`bi ${item.icon}`} style={{ color: item.c, fontSize: "1.5rem", marginBottom: "12px", display: "block", opacity: 0.8 }} />
                    <div style={{ fontSize: "2.4rem", fontWeight: 900, color: B.navy, lineHeight: 1 }}>{v}</div>
                    <div style={{ fontSize: "0.85rem", fontWeight: 700, color: B.text2, marginTop: "8px" }}>{item.l}</div>
                    <div style={{ fontSize: "0.7rem", color: "#64748B", marginTop: "4px" }}>{item.s}</div>
                  </div>
                );
              })}"""
              
    content = re.sub(old_mapping, new_mapping, content)
    
    with open("src/components/SolutionTemplate.js", "w") as f:
        f.write(content)

if __name__ == "__main__":
    fix_template()
