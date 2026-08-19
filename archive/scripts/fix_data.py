import re

def fix_data():
    files = ["src/data/solutionsDataPart1.js", "src/data/solutionsDataPart2.js"]
    for file in files:
        with open(file, "r") as f:
            content = f.read()

        # Remove the function definition and replace with an array of objects
        # We need to turn:
        # items: (counts) => [
        #   { v: counts.docs... , l: "...", s: "...", icon: "...", c: "..." },
        #   ...
        # ]
        # into:
        # items: [
        #   { l: "...", s: "...", icon: "...", c: "..." },
        #   ...
        # ]
        
        # A simple regex to just strip out the `v: ... ,` part and the `(counts) =>` part
        content = content.replace("items: (counts) => [", "items: [")
        content = re.sub(r'v: [^,]+,\s*', '', content)
        
        with open(file, "w") as f:
            f.write(content)

if __name__ == "__main__":
    fix_data()
