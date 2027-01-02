import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { organizations } from './experience-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function render(base, companyLevel) {
  const roleLevel = companyLevel + 1;
  return organizations.map(({ name, logo, duration, location, roles }) => `
<section class="experience-item">
  <div class="experience-meta">
    <p class="experience-duration"><em>${escape(duration)}</em></p>
    <div class="experience-logo"><img src="${base}assets/organizations/${logo}" alt="" loading="lazy" decoding="async"></div>
    <p class="experience-location">${escape(location)}</p>
  </div>
  <div class="experience-content">
    <h${companyLevel} class="experience-company">${escape(name)}</h${companyLevel}>
    ${roles.map(([title, dates, description, tags, bullets]) => `
    <article class="experience-role">
      <header><h${roleLevel}>${escape(title)}</h${roleLevel}><span class="experience-role-date">${escape(dates)}</span></header>
      ${description ? `<p>${escape(description)}</p>` : ''}
      ${bullets?.length ? `<ul>${bullets.map((bullet) => `<li>${escape(bullet)}</li>`).join('')}</ul>` : ''}
      ${tags.length ? `<div class="tags" aria-label="Skills">${tags.map((tag) => `<span class="tag">${escape(tag)}</span>`).join('')}</div>` : ''}
    </article>`).join('')}
  </div>
</section>`).join('\n');
}

for (const [file, base, level] of [['index.html', './', 3], ['experience/index.html', '../', 2]]) {
  const target = path.join(root, file);
  const html = await readFile(target, 'utf8');
  const start = '<!-- experience:start -->';
  const end = '<!-- experience:end -->';
  const from = html.indexOf(start);
  const to = html.indexOf(end, from);
  if (from < 0 || to < 0) throw new Error(`Missing experience markers in ${file}`);
  const updated = `${html.slice(0, from + start.length)}\n${render(base, level)}\n${html.slice(to)}`;
  if (updated !== html) await writeFile(target, updated, 'utf8');
}
