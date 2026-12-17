import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

export interface SocialLink {
  label: string;
  icon: string;
  url: string;
}

export interface SiteContent {
  name: string;
  wordmark: string;
  job_title: string;
  role: string;
  monogram: string;
  status_label: string;
  greeting: string;
  headline_line1: string;
  headline_line2: string;
  phrases: string[];
  intro: string;
  availability: string;
  connect_label: string;
  view_all: string;
  cta_title: string;
  cta_body: string;
  location: string;
  location_short: string;
  about_title: string;
  about_body: string;
  work_title: string;
  work_intro: string;
  work_note: string;
  projects_title: string;
  projects_intro: string;
  experience_title: string;
  experience_intro: string;
  skills_title: string;
  education_title: string;
  languages_title: string;
  certs_title: string;
  certs_intro: string;
  contact_title: string;
  contact_intro: string;
  primary_cta: string;
  secondary_cta: string;
  email: string;
  email_subject: string;
  footer_blurb: string;
  seo_title: string;
  seo_description: string;
  socials: SocialLink[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current: boolean;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  note: string;
  stack: string[];
  code_url: string;
  live_url: string;
  preview: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  verify_url: string;
  badge: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  location: string;
  start: string;
  end: string;
  note: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  level: string;
}

const dataDir = path.join(process.cwd(), 'src/data');

function loadYaml(name: string): unknown {
  const file = path.join(dataDir, name);
  return YAML.parse(fs.readFileSync(file, 'utf8'));
}

function str(value: unknown): string {
  if (value == null) return '';
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return String(value).trim();
}

function bool(value: unknown): boolean {
  return value === true || value === 'true';
}

function lines(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (typeof item === 'string') return item.trim();
      if (item && typeof item === 'object' && 'text' in item) {
        return str((item as { text?: unknown }).text);
      }
      return '';
    })
    .filter(Boolean);
}

function items<T>(data: unknown, map: (row: Record<string, unknown>, index: number) => T): T[] {
  const list = Array.isArray(data)
    ? data
    : data && typeof data === 'object' && Array.isArray((data as { items?: unknown }).items)
      ? (data as { items: unknown[] }).items
      : [];
  return list
    .filter((row): row is Record<string, unknown> => !!row && typeof row === 'object')
    .map(map);
}

function fallback(value: string, backup: string): string {
  return value || backup;
}

const siteRaw = (loadYaml('site.yml') ?? {}) as Record<string, unknown>;

export const site: SiteContent = {
  name: fallback(str(siteRaw.name), 'Jessica Tiwari'),
  wordmark: fallback(str(siteRaw.wordmark), 'JESSICA.TIWARI'),
  job_title: fallback(str(siteRaw.job_title), 'Chief Technology Officer'),
  role: fallback(str(siteRaw.role), 'CTO · AI Engineer · AWS Solutions Architect'),
  monogram: fallback(str(siteRaw.monogram), 'JT'),
  status_label: fallback(str(siteRaw.status_label), 'Available for opportunities'),
  greeting: fallback(str(siteRaw.greeting), "Hi, I'm"),
  headline_line1: fallback(str(siteRaw.headline_line1), 'Building the next'),
  headline_line2: fallback(str(siteRaw.headline_line2), 'product platform.'),
  phrases: lines(siteRaw.phrases).length ? lines(siteRaw.phrases) : ['Chief Technology Officer'],
  intro: str(siteRaw.intro),
  availability: str(siteRaw.availability),
  connect_label: fallback(str(siteRaw.connect_label), "Let's Connect"),
  view_all: fallback(str(siteRaw.view_all), 'View all'),
  cta_title: fallback(str(siteRaw.cta_title), "Let's build something that holds up"),
  cta_body: str(siteRaw.cta_body),
  location: str(siteRaw.location),
  location_short: str(siteRaw.location_short),
  about_title: fallback(str(siteRaw.about_title), 'About'),
  about_body: str(siteRaw.about_body),
  work_title: fallback(str(siteRaw.work_title), 'Work'),
  work_intro: str(siteRaw.work_intro),
  work_note: str(siteRaw.work_note),
  projects_title: fallback(str(siteRaw.projects_title), 'Projects'),
  projects_intro: str(siteRaw.projects_intro),
  experience_title: fallback(str(siteRaw.experience_title), 'Experience'),
  experience_intro: str(siteRaw.experience_intro),
  skills_title: fallback(str(siteRaw.skills_title), 'Skills'),
  education_title: fallback(str(siteRaw.education_title), 'Education'),
  languages_title: fallback(str(siteRaw.languages_title), 'Languages'),
  certs_title: fallback(str(siteRaw.certs_title), 'Certifications'),
  certs_intro: str(siteRaw.certs_intro),
  contact_title: fallback(str(siteRaw.contact_title), 'Contact'),
  contact_intro: str(siteRaw.contact_intro),
  primary_cta: fallback(str(siteRaw.primary_cta), 'View Work'),
  secondary_cta: fallback(str(siteRaw.secondary_cta), 'Reach out to me'),
  email: fallback(str(siteRaw.email), 'jess.tiwari2@gmail.com'),
  email_subject: fallback(str(siteRaw.email_subject), 'Hello Jessica'),
  footer_blurb: str(siteRaw.footer_blurb),
  seo_title: fallback(str(siteRaw.seo_title), 'Jessica Tiwari · CTO, AI Engineer, AWS Solutions Architect'),
  seo_description: str(siteRaw.seo_description),
  socials: [],
};

site.socials = (Array.isArray(siteRaw.socials) ? siteRaw.socials : [])
  .filter((row): row is Record<string, unknown> => !!row && typeof row === 'object')
  .map((row) => ({
    label: str(row.label),
    icon: str(row.icon).toLowerCase(),
    url: str(row.url),
  }))
  .filter((row) => row.label && row.url);

export const experience: ExperienceItem[] = items(loadYaml('experience.yml'), (row, index) => ({
  id: str(row.id) || `role-${index + 1}`,
  role: str(row.role),
  company: str(row.company),
  location: str(row.location),
  start: str(row.start).slice(0, 10),
  end: str(row.end).slice(0, 10),
  current: bool(row.current),
  highlights: lines(row.highlights),
})).filter((row) => row.role || row.company);

export const projects: ProjectItem[] = items(loadYaml('projects.yml'), (row, index) => ({
  id: str(row.id) || `project-${index + 1}`,
  title: str(row.title),
  summary: str(row.summary),
  note: str(row.note),
  stack: lines(row.stack),
  code_url: str(row.code_url),
  live_url: str(row.live_url),
  preview: str(row.preview),
})).filter((row) => row.title);

export const skills: SkillGroup[] = items(loadYaml('skills.yml'), (row, index) => ({
  id: str(row.id) || `skill-${index + 1}`,
  title: str(row.title),
  summary: str(row.summary),
  items: lines(row.items),
})).filter((row) => row.title);

export const certifications: CertificationItem[] = items(loadYaml('certifications.yml'), (row, index) => ({
  id: str(row.id) || `cert-${index + 1}`,
  title: str(row.title),
  issuer: str(row.issuer),
  year: str(row.year),
  verify_url: str(row.verify_url),
  badge: str(row.badge),
})).filter((row) => row.title);

export const education: EducationItem[] = items(loadYaml('education.yml'), (row, index) => ({
  id: str(row.id) || `edu-${index + 1}`,
  degree: str(row.degree),
  school: str(row.school),
  location: str(row.location),
  start: str(row.start),
  end: str(row.end),
  note: str(row.note),
})).filter((row) => row.degree || row.school);

export const languages: LanguageItem[] = items(loadYaml('languages.yml'), (row, index) => ({
  id: str(row.id) || `lang-${index + 1}`,
  name: str(row.name),
  level: str(row.level),
})).filter((row) => row.name);

export function mailto(email = site.email, subject = site.email_subject): string {
  const params = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return `mailto:${email}${params}`;
}

export function formatDate(value: string): string {
  const iso = value.slice(0, 10);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return value;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatRange(start: string, end: string, current: boolean): string {
  const startLabel = start ? formatDate(start) : '';
  const endLabel = current || !end ? 'Present' : formatDate(end);
  if (!startLabel) return endLabel;
  return `${startLabel} — ${endLabel}`;
}

export function personJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.job_title,
    description: site.seo_description,
    url: 'https://www.jessicatiwari.com.np/',
    email: `mailto:${site.email}`,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'NP',
    },
    sameAs: site.socials.map((item) => item.url),
    knowsLanguage: languages.map((item) => item.name),
    knowsAbout: skills.map((item) => item.title),
    alumniOf: education.map((item) => ({
      '@type': 'CollegeOrUniversity',
      name: item.school,
    })),
  };
}
