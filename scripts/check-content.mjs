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
  return YAML.parse(fs.readFileSync(path.join(root, file), 'utf8'));
}

const site = readYaml('src/data/site.yml');
if (site.email !== 'jess.tiwari2@gmail.com') fail('site email is not jess.tiwari2@gmail.com');
if (!String(site.availability).includes('Chancenkarte')) fail('availability line is missing');
if (!Array.isArray(site.phrases) || site.phrases.length < 2) fail('rotating role phrases are missing');
if (!String(site.status_label)) fail('status pill is missing');
if (!String(site.name).includes('Jessica Tiwari')) fail('name is missing');
if (!String(site.greeting)) fail('greeting is missing');

const experience = readYaml('src/data/experience.yml').items;
if (experience.length < 5) fail('expected at least 5 roles');
for (const role of experience) {
  if (!role.role || !role.company || !role.start) fail(`role ${role.id || role.role} is missing fields`);
  const blob = JSON.stringify(role.highlights ?? []);
  if (role.id === 'tdc-cto' && !blob.includes('9.84') && !blob.includes('19.3')) {
    fail('CTO metrics are missing');
  }
}

const projects = readYaml('src/data/projects.yml').items;
const titles = projects.map((item) => item.title);
for (const title of ['Cryptoflow', 'Voice Assistant', 'Job Recommendation Platform', 'EZ Grades']) {
  if (!titles.includes(title)) fail(`missing project ${title}`);
}
const job = projects.find((item) => item.id === 'job-recommendation');
if (job?.live_url) fail('job recommendation still has a live URL');
const voice = projects.find((item) => item.id === 'voice-assistant');
if (voice?.live_url) fail('voice assistant should not have an empty live button');
const ez = projects.find((item) => item.id === 'ez-grades');
if (ez?.code_url) fail('EZ Grades should not show an empty code button');

const certs = readYaml('src/data/certifications.yml').items;
if (certs.length !== 6) fail(`expected 6 certifications, found ${certs.length}`);
for (const cert of certs) {
  if (!cert.verify_url?.startsWith('https://')) fail(`${cert.title} has no verify URL`);
}
if (!certs.some((cert) => cert.verify_url.includes('fd849da93ab740b7bcaafc5e7f1de1ec'))) {
  fail('AWS Solutions Architect verify link is missing');
}

const education = readYaml('src/data/education.yml').items;
if (!education.some((item) => String(item.school).includes('Purbanchal'))) fail('education is missing');
const languages = readYaml('src/data/languages.yml').items;
if (languages.length < 2) fail('languages are missing');

for (const file of ['src/content/work/crm.yml', 'src/content/work/membership-platform.yml']) {
  const study = readYaml(file);
  for (const key of ['title', 'headline', 'problem', 'approach', 'architecture_body', 'outcome']) {
    if (!study[key]) fail(`${file} is missing ${key}`);
  }
  if (!study.architecture_image?.startsWith('/images/')) fail(`${file} is missing its diagram`);
}
const crm = readYaml('src/content/work/crm.yml');
if (crm.illustration !== 'crm') fail('CRM case study should show the illustration');

const config = fs.readFileSync(path.join(root, 'public/admin/config.yml'), 'utf8');
YAML.parse(config);
if (!config.includes('repo: jesca20/Portfolio')) fail('admin config is pointed at the wrong repo');
if (!config.includes('branch: main')) fail('admin config is not saving to main');
if (!config.includes('private_config:')) fail('admin config is missing the private config');
if (/base_url:/.test(config)) fail('admin config should not set an OAuth base_url');
if (/^collections:/m.test(config)) fail('the public admin config still lists the content fields');
const privateConfigPath = path.join(root, '.sveltia/config.yml');
if (!fs.existsSync(privateConfigPath)) fail('private editor config is missing');
const privateConfig = fs.readFileSync(privateConfigPath, 'utf8');
YAML.parse(privateConfig);
if (!privateConfig.includes('collections:')) fail('private editor config has no collections');
if (privateConfig.includes('github_pat') || privateConfig.includes('ghp_')) fail('private editor config contains a token');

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
