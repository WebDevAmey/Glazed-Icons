// Switches every install command in the README and on the site between GitHub and npm.
//   node scripts/install-from.mjs npm      (npm publish does this through prepublishOnly)
//   node scripts/install-from.mjs github
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const GITHUB = 'github:WebDevAmey/Glazed-Icons';
const from = process.argv[2];
if (!['npm', 'github'].includes(from)) { console.error('usage: node scripts/install-from.mjs npm|github'); process.exit(1); }

const spec = from === 'npm' ? 'glaze-icons' : GITHUB;
fs.writeFileSync(path.join(root, 'src', 'install.json'), JSON.stringify({ from, install: `npm i ${spec}`, npx: `npx ${spec}` }, null, 2) + '\n');

const blocks = {
  install: '```bash\nnpm i ' + spec + '\n```' + (from === 'npm' ? '' : '\n\nThis installs from GitHub until the first npm release. Import it as `glaze-icons`.'),
  cli: from === 'npm'
    ? '`npx glaze-icons` works with or without the package installed.'
    : `Once the package is installed, \`npx glaze-icons\` runs its CLI. To use the CLI on its own, write\n\`npx ${GITHUB}\` instead.`,
};
const file = path.join(root, 'README.md');
let text = fs.readFileSync(file, 'utf8');
for (const [name, body] of Object.entries(blocks)) {
  const re = new RegExp(`(<!-- ${name}:begin -->\\n)[\\s\\S]*?(<!-- ${name}:end -->)`);
  if (!re.test(text)) throw new Error(`README.md has no ${name} block`);
  text = text.replace(re, (_, a, b) => a + body + '\n' + b);
}
fs.writeFileSync(file, text);
console.log(`install commands now use ${from}`);
