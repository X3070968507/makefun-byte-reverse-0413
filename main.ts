const fs = require('fs');
const input = fs.readFileSync(0, 'utf8');
const output = input
  .split('\n')
  .map((line: string) => [...line].reverse().join(''))
  .join('\n');
process.stdout.write(output);
