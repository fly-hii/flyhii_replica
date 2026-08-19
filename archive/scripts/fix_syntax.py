import os

filepath = "src/app/services/ai-development/ai-product-development/page.js"



with open(filepath, "r") as f:
    content = f.read()
# Fix the broken style attributes in the AI Experts section
content = content.replace("style={ width: '50px', height: '50px', objectFit: 'cover', zIndex: 5 } />", "style={{ width: '50px', height: '50px', objectFit: 'cover', zIndex: 5 }} />")
content = content.replace("style={ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 4 } />", "style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 4 }} />")
content = content.replace("style={ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 3 } />", "style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 3 }} />")
content = content.replace("style={ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 2 } />", "style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 2 }} />")
content = content.replace("style={ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 1 } />", "style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 1 }} />")

# Fix the broken style attributes in the Kick Off section
content = content.replace("style={ width: '80px', height: '80px', objectFit: 'cover', zIndex: 3 } />", "style={{ width: '80px', height: '80px', objectFit: 'cover', zIndex: 3 }} />")
content = content.replace("style={ width: '80px', height: '80px', objectFit: 'cover', marginLeft: '-25px', zIndex: 2 } />", "style={{ width: '80px', height: '80px', objectFit: 'cover', marginLeft: '-25px', zIndex: 2 }} />")
content = content.replace("style={ width: '80px', height: '80px', objectFit: 'cover', marginLeft: '-25px', zIndex: 1 } />", "style={{ width: '80px', height: '80px', objectFit: 'cover', marginLeft: '-25px', zIndex: 1 }} />")

with open(filepath, "w") as f:
    f.write(content)

print("Fixed syntax error.")
