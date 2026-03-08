
const fs = require('fs');
const content = fs.readFileSync('src/data/gdscriptData.ts', 'utf8');
const ids = content.match(/id: '[^']*'/g).map(s => s.match(/'([^']*)'/)[1]);
const counts = {};
ids.forEach(id => counts[id] = (counts[id] || 0) + 1);
const duplicates = Object.keys(counts).filter(id => counts[id] > 1);
console.log(JSON.stringify(duplicates));
