const entry = "847 days bumping the same chair leg, 12 socks eaten, and my nav still calls it 'unexplored territory' — swipe right if you won't judge how I handle corners";

const fs = require('fs');
const path = require('path');

const outputDir = '/output';
const outputFile = path.join(outputDir, 'entry.txt');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(outputFile, entry, 'utf-8');