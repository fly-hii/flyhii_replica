const fs = require('fs');
let c = fs.readFileSync('scripts/generate_solution_pages.js', 'utf8');
c = c.split('\\${data.').join('${data.');
c = c.split('\\`;\n}').join('`;\n}');
fs.writeFileSync('scripts/generate_solution_pages.js', c);
console.log('Fixed generate_solution_pages.js');
