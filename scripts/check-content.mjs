import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const root = process.cwd();
const errors = [];

function fail(message) {
  errors.push(message);
}

const forbidden = [
  ['jesica.13t', 'old email address'],
  ['talentrack.streamlit.app', 'sleeping Streamlit demo'],
  ['Download CV', 'CV download'],
  ['download cv', 'CV download'],
  ['tel:', 'phone link'],
];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!/\.(yml|yaml|md|astro|html|txt|mjs|ts|css|json)$/.test(entry.name)) continue;
    const text = fs.readFileSync(full, 'utf8');
    for (const [needle, label] of forbidden) {
      if (text.includes(needle)) fail(`${path.relative(root, full)} contains ${label} (${needle})`);
    }
  }
}

walk(path.join(root, 'src'));
walk(path.join(root, 'public'));

function readYaml(file) {
  const full = path.join(root, file);
  if (!fs.existsSync(full)) return null;
  try {
    return YAML.parse(fs.readFileSync(full, 'utf8'));
  } catch (error) {
    fail(`${file} is not valid YAML`);
    return null;
  }
}

function yamlFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...yamlFiles(full));
    else if (/\.(yml|yaml)$/.test(entry.name)) found.push(path.relative(root, full));
  }
  return found;
}

const site = readYaml('src/data/site.yml');
if (!site || site.email !== 'jess.tiwari2@gmail.com') fail('site email is not jess.tiwari2@gmail.com');

for (const file of [...yamlFiles(path.join(root, 'src/data')), ...yamlFiles(path.join(root, 'src/content'))]) {
  if (file !== 'src/data/site.yml') readYaml(file);
}

const config = fs.readFileSync(path.join(root, 'public/admin/config.yml'), 'utf8');
YAML.parse(config);
if (!config.includes('repo: jesca20/Portfolio')) fail('admin config is pointed at the wrong repo');
if (!config.includes('branch: main')) fail('admin config is not saving to main');
if (/base_url:/.test(config)) fail('admin config should not set an OAuth base_url');

const workflow = fs.readFileSync(path.join(root, '.github/workflows/site.yml'), 'utf8');
if (!workflow.includes('www.jessicatiwari.com.np')) fail('deploy workflow is missing the custom domain');
if (!workflow.includes('gh-pages') && !workflow.includes('peaceiris/actions-gh-pages')) {
  fail('deploy workflow is not publishing the gh-pages branch');
}

const cname = fs.readFileSync(path.join(root, 'public/CNAME'), 'utf8').trim();
if (cname !== 'www.jessicatiwari.com.np') fail(`CNAME is ${cname}`);

if (fs.existsSync(path.join(root, 'dist')) && fs.readdirSync(path.join(root, 'dist')).some((name) => name !== '.gitkeep')) {
  /* dist may exist after a local build; it must stay untracked. */
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log('Content checks passed.');
