import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const errors = [];

function fail(message) {
  errors.push(message);
}

function read(file) {
  const full = path.join(dist, file);
  if (!fs.existsSync(full)) {
    fail(`missing ${file}`);
    return '';
  }
  return fs.readFileSync(full, 'utf8');
}

const home = read('index.html');
const required = [
  'jess.tiwari2@gmail.com',
  'application/ld+json',
  'og:image',
  'rel="canonical"',
];
for (const needle of required) {
  if (!home.includes(needle)) fail(`homepage is missing ${needle}`);
}

const forbidden = ['jesica.13t', 'talentrack.streamlit.app', 'Download CV', 'tel:'];
const pages = ['index.html'];
for (const file of ['work/crm/index.html', 'work/membership-platform/index.html']) {
  if (fs.existsSync(path.join(dist, file))) pages.push(file);
}
for (const file of pages) {
  const html = file === 'index.html' ? home : read(file);
  for (const needle of forbidden) {
    if (html.includes(needle)) fail(`${file} contains ${needle}`);
  }
}

const h1s = home.match(/<h1[\s>]/g) ?? [];
if (h1s.length !== 1) fail(`homepage has ${h1s.length} h1 elements`);

if (home.includes('href=""')) fail('homepage has an empty link');
if (/aria-label="Verify\s*"/.test(home)) fail('a certification verify link has no accessible name');

if (read('CNAME').trim() !== 'www.jessicatiwari.com.np') fail('built CNAME is wrong');
if (!read('robots.txt').includes('Sitemap:')) fail('robots.txt has no sitemap');
if (!read('robots.txt').includes('Disallow: /admin/')) fail('robots.txt does not hide the editor');
if (!fs.existsSync(path.join(dist, 'sitemap-index.xml')) && !fs.existsSync(path.join(dist, 'sitemap.xml'))) {
  fail('sitemap was not generated');
}
if (!read('admin/index.html').includes('@sveltia/cms@')) fail('editor script is missing');
if (!read('admin/config.yml').includes('jesca20/Portfolio')) fail('editor config was not copied');
for (const file of ['og.png', 'favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', '404.html']) {
  if (!fs.existsSync(path.join(dist, file))) fail(`missing ${file}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log('Build checks passed.');
