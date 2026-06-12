const fs = require('fs');
const lines = fs.readFileSync('study-data.js', 'utf-8').split('\n');
lines.forEach(l => {
  const m = l.match(/^\s+"([a-z_]+)":\s*\{/);
  if (m) console.log(m[1]);
});
