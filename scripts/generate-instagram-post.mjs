#!/usr/bin/env node
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { instagramCalendar } from './instagram-calendar.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

function getIsoWeekInfo(date = new Date()) {
  const utc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((utc - yearStart) / 86400000 + 1) / 7);
  return { year: utc.getUTCFullYear(), week };
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function toDataUri(relPath) {
  const absPath = path.resolve(projectRoot, relPath);
  const buf = await readFile(absPath);
  const ext = path.extname(absPath).toLowerCase();
  const mime =
    ext === '.png'
      ? 'image/png'
      : ext === '.webp'
        ? 'image/webp'
        : ext === '.svg'
          ? 'image/svg+xml'
          : 'image/jpeg';
  return `data:${mime};base64,${buf.toString('base64')}`;
}

async function resolveBrowserExecutable() {
  const envPath = process.env.BROWSER_EXECUTABLE || process.env.TEST_BROWSER_EXECUTABLE;
  if (envPath && existsSync(envPath)) return envPath;

  const defaultPath = chromium.executablePath();
  if (defaultPath && existsSync(defaultPath)) return defaultPath;

  const cacheDir = path.join(os.homedir(), '.cache', 'ms-playwright');
  if (existsSync(cacheDir)) {
    const entries = await readdir(cacheDir);
    for (const entry of entries.filter((e) => e.startsWith('chromium-')).sort().reverse()) {
      for (const rel of ['chrome-linux64/chrome', 'chrome-linux/chrome']) {
        const candidate = path.join(cacheDir, entry, rel);
        if (existsSync(candidate)) return candidate;
      }
    }
  }
  return undefined;
}

function buildFeedHtml(post, { logoUri, photoUri, phone, siteLabel }) {
  const highlightsHtml = post.highlights
    .map(
      (item) => `
      <div class="stat">
        <span class="stat-label">${escapeHtml(item.label)}</span>
        <strong class="stat-value">${escapeHtml(item.value)}</strong>
      </div>`,
    )
    .join('');

  const languagesHtml = post.languages?.length
    ? `<div class="lang-row"><span class="lang-title">Driver / Guide languages</span><div class="lang-pills">${post.languages
        .map((lang) => `<span class="lang-pill">${escapeHtml(lang)}</span>`)
        .join('')}</div></div>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  @import url('https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500;6..72,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1080px;
    height: 1350px;
    overflow: hidden;
    background: #102a22;
    color: #ffffff;
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    display: flex;
    flex-direction: column;
  }
  .top-bar {
    height: 104px;
    background: #ffffff;
    color: #161d19;
    padding: 0 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #dde1d8;
    flex-shrink: 0;
  }
  .top-bar img {
    height: 58px;
    width: auto;
    display: block;
  }
  .top-meta {
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: 20px;
    font-weight: 600;
    color: #4f5953;
  }
  .badge {
    background: #f4f5f1;
    border: 1px solid #d5dbd0;
    color: #102a22;
    padding: 10px 20px;
    border-radius: 999px;
    font-size: 19px;
    font-weight: 700;
  }
  .photo-stage {
    position: relative;
    height: ${post.languages?.length ? '555px' : '620px'};
    width: 100%;
    overflow: hidden;
    flex-shrink: 0;
    background: #1a3d32;
  }
  .photo-stage img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: ${escapeHtml(post.imagePosition || 'center')};
    display: block;
  }
  .photo-stage::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(16,42,34,0) 58%, rgba(16,42,34,0.82) 92%, #102a22 100%);
  }
  .panel {
    flex: 1;
    background: #102a22;
    padding: 18px 60px 52px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .kicker {
    font-size: 22px;
    font-weight: 600;
    color: #f5c352;
    margin-bottom: 14px;
  }
  h1 {
    font-family: 'Newsreader', Georgia, serif;
    font-weight: 500;
    font-size: 62px;
    line-height: 1.07;
    letter-spacing: -0.024em;
    color: #ffffff;
    max-width: 18ch;
  }
  .subtext {
    margin-top: 20px;
    font-size: 23px;
    line-height: 1.48;
    color: #d6e2dc;
    max-width: 48ch;
  }
  .stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
    padding-top: 26px;
    margin-top: 26px;
    border-top: 1px solid rgba(255,255,255,0.18);
  }
  .stat-label {
    display: block;
    font-size: 16px;
    color: #a9bdb3;
    margin-bottom: 6px;
  }
  .stat-value {
    display: block;
    font-size: 20px;
    line-height: 1.3;
    font-weight: 700;
    color: #ffffff;
  }
  .lang-row {
    margin-top: 22px;
    padding-top: 20px;
    border-top: 1px solid rgba(255,255,255,0.16);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .lang-title {
    font-size: 16px;
    font-weight: 600;
    color: #f5c352;
    white-space: nowrap;
  }
  .lang-pills {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
  }
  .lang-pill {
    background: rgba(255,255,255,0.1);
    border: 1px solid rgba(245,195,82,0.45);
    color: #ffffff;
    font-size: 16px;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 999px;
  }
  .footer-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 28px;
    padding-top: 24px;
    border-top: 1px solid rgba(255,255,255,0.14);
  }
  .cta-pill {
    background: #c24604;
    color: #ffffff;
    font-size: 21px;
    font-weight: 700;
    padding: 16px 28px;
    border-radius: 8px;
  }
  .contact-info {
    text-align: right;
  }
  .contact-phone {
    display: block;
    font-size: 24px;
    font-weight: 700;
    color: #f5c352;
  }
  .contact-loc {
    display: block;
    margin-top: 4px;
    font-size: 17px;
    color: #c8d6cf;
  }
</style>
</head>
<body>
  <header class="top-bar">
    <img src="${logoUri}" alt="Saumya Tours" />
    <div class="top-meta">
      <span class="badge">${escapeHtml(post.badge)}</span>
    </div>
  </header>
  <div class="photo-stage">
    <img src="${photoUri}" alt="" />
  </div>
  <section class="panel">
    <div>
      <p class="kicker">${escapeHtml(post.kicker)}</p>
      <h1>${escapeHtml(post.headline)}</h1>
      <p class="subtext">${escapeHtml(post.subtext)}</p>
      <div class="stats">${highlightsHtml}</div>
      ${languagesHtml}
    </div>
    <footer class="footer-bar">
      <div class="cta-pill">${escapeHtml(post.cta)}</div>
      <div class="contact-info">
        <span class="contact-phone">WhatsApp ${escapeHtml(phone)}</span>
        <span class="contact-loc">${escapeHtml(siteLabel)}</span>
      </div>
    </footer>
  </section>
</body>
</html>`;
}

function buildStoryHtml(post, { logoUri, photoUri, phone, siteLabel }) {
  const highlightsHtml = post.highlights
    .map(
      (item) => `
      <div class="pill">
        <span>${escapeHtml(item.label)}</span>
        <strong>${escapeHtml(item.value)}</strong>
      </div>`,
    )
    .join('');

  const languagesHtml = post.languages?.length
    ? `<div class="story-langs">${post.languages
        .map((lang) => `<span>${escapeHtml(lang)}</span>`)
        .join('')}</div>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  @import url('https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500;6..72,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    position: relative;
    background: #102a22;
    color: #ffffff;
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  }
  .bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 68%;
    object-fit: cover;
    object-position: ${escapeHtml(post.imagePosition || 'center')};
  }
  .scrim {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(180deg, rgba(16,42,34,0.68) 0%, rgba(16,42,34,0.12) 26%, rgba(16,42,34,0.78) 54%, #102a22 66%, #102a22 100%);
  }
  .content {
    position: relative;
    z-index: 1;
    height: 100%;
    padding: 180px 68px 220px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .logo-card {
    background: rgba(255,255,255,0.96);
    padding: 14px 24px;
    border-radius: 10px;
  }
  .logo-card img {
    height: 48px;
    width: auto;
    display: block;
  }
  .story-tag {
    background: rgba(16,42,34,0.82);
    border: 1px solid rgba(245,195,82,0.55);
    color: #f5c352;
    padding: 12px 22px;
    border-radius: 999px;
    font-size: 20px;
    font-weight: 700;
  }
  .bottom {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .kicker {
    font-size: 24px;
    font-weight: 600;
    color: #f5c352;
  }
  h1 {
    font-family: 'Newsreader', Georgia, serif;
    font-weight: 500;
    font-size: 74px;
    line-height: 1.06;
    letter-spacing: -0.025em;
  }
  .subtext {
    font-size: 27px;
    line-height: 1.48;
    color: #d8e4de;
  }
  .pills {
    display: grid;
    gap: 14px;
    margin-top: 8px;
  }
  .pill {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 20px;
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.16);
    border-radius: 10px;
    padding: 18px 24px;
  }
  .pill span {
    font-size: 20px;
    color: #b4c8be;
  }
  .pill strong {
    font-size: 23px;
    font-weight: 700;
    color: #ffffff;
    text-align: right;
  }
  .story-langs {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .story-langs span {
    background: rgba(245,195,82,0.14);
    border: 1px solid rgba(245,195,82,0.5);
    color: #f5c352;
    font-size: 19px;
    font-weight: 700;
    padding: 8px 16px;
    border-radius: 999px;
  }
  .story-cta {
    margin-top: 10px;
    background: #f5c352;
    color: #102a22;
    border-radius: 10px;
    padding: 24px 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
  }
  .story-cta strong {
    font-size: 25px;
    font-weight: 800;
  }
  .story-cta span {
    font-size: 22px;
    font-weight: 700;
  }
  .loc-line {
    text-align: center;
    font-size: 20px;
    color: #b9ccc2;
  }
</style>
</head>
<body>
  <img class="bg" src="${photoUri}" alt="" />
  <div class="scrim"></div>
  <main class="content">
    <div class="top-row">
      <div class="logo-card"><img src="${logoUri}" alt="Saumya Tours" /></div>
      <div class="story-tag">${escapeHtml(post.storyTag)}</div>
    </div>
    <div class="bottom">
      <p class="kicker">${escapeHtml(post.kicker)}</p>
      <h1>${escapeHtml(post.headline)}</h1>
      <p class="subtext">${escapeHtml(post.subtext)}</p>
      <div class="pills">${highlightsHtml}</div>
      ${languagesHtml}
      <div class="story-cta">
        <strong>${escapeHtml(post.cta)}</strong>
        <span>${escapeHtml(phone)}</span>
      </div>
      <p class="loc-line">${escapeHtml(siteLabel)}</p>
    </div>
  </main>
</body>
</html>`;
}

function buildCaption(post, { phone, website, address }) {
  const lines = [
    post.captionHook,
    '',
    ...post.captionBody.flatMap((p) => [p, '']),
    `WhatsApp / Call: ${phone}`,
    ...(website ? [`Website: ${website}`] : []),
    `Office: ${address}`,
    '',
    post.hashtags.join(' '),
  ];
  return `${lines.join('\n')}\n`;
}

function parseArgs(argv) {
  const opts = { list: false, all: false, week: null, topic: null, outDir: null };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--list') opts.list = true;
    else if (arg === '--all') opts.all = true;
    else if (arg === '--week') opts.week = Number(argv[++i]);
    else if (arg === '--topic') opts.topic = argv[++i];
    else if (arg === '--out') opts.outDir = argv[++i];
  }
  return opts;
}

async function generateOne(browser, post, { folderName, outRoot, logoUri, phone, website, address, siteLabel }) {
  const dir = path.join(outRoot, folderName);
  await mkdir(dir, { recursive: true });
  const photoUri = await toDataUri(post.image);

  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  await page.setContent(buildFeedHtml(post, { logoUri, photoUri, phone, siteLabel }), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(dir, 'post.png'), type: 'png' });

  await page.setViewportSize({ width: 1080, height: 1920 });
  await page.setContent(buildStoryHtml(post, { logoUri, photoUri, phone, siteLabel }), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(dir, 'story.png'), type: 'png' });
  await page.close();

  const caption = buildCaption(post, { phone, website, address });
  await writeFile(path.join(dir, 'caption.txt'), caption, 'utf8');
  await writeFile(
    path.join(dir, 'post.json'),
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        slug: post.slug,
        kicker: post.kicker,
        headline: post.headline,
        caption,
        hashtags: post.hashtags,
        files: {
          feedPost: path.join(dir, 'post.png'),
          story: path.join(dir, 'story.png'),
          caption: path.join(dir, 'caption.txt'),
        },
      },
      null,
      2,
    ) + '\n',
    'utf8',
  );

  return dir;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.list) {
    console.log(`Saumya Tours ${instagramCalendar.length}-Week Instagram Rotation:\n`);
    instagramCalendar.forEach((p, idx) => {
      console.log(`  Week ${String(idx + 1).padStart(2, '0')}  ${p.slug.padEnd(25)} — ${p.headline}`);
    });
    return;
  }

  const phone = process.env.PUBLIC_CONTACT_PHONE || '+94760940677';
  const address = process.env.PUBLIC_OFFICE_ADDRESS || 'Pita Kotte, Sri Lanka';
  const website = (process.env.SITE_URL || 'https://saumyatours.com').replace(/\/$/, '');
  const siteLabel = website.replace(/^https?:\/\//, '');
  const outRoot = path.resolve(projectRoot, opts.outDir || 'social/instagram');
  const logoUri = await toDataUri('public/images/saumya-logo-v2.png');

  const { year, week } = getIsoWeekInfo();
  let targets = [];

  if (opts.all) {
    targets = instagramCalendar.map((post, idx) => ({
      post,
      folderName: `slot-${String(idx + 1).padStart(2, '0')}-${post.slug}`,
    }));
  } else if (opts.topic) {
    const found = instagramCalendar.find((p) => p.slug === opts.topic);
    if (!found) {
      console.error(`Unknown topic "${opts.topic}". Run with --list to see available topics.`);
      process.exit(1);
    }
    targets = [{ post: found, folderName: `${year}-W${String(week).padStart(2, '0')}-${found.slug}` }];
  } else {
    const selectedWeek = Number.isInteger(opts.week) && opts.week > 0 ? opts.week : week;
    const index = (selectedWeek - 1) % instagramCalendar.length;
    const post = instagramCalendar[index];
    targets = [{ post, folderName: `${year}-W${String(selectedWeek).padStart(2, '0')}-${post.slug}` }];
  }

  const executablePath = await resolveBrowserExecutable();
  const browser = await chromium.launch({ executablePath, headless: true });
  try {
    for (const target of targets) {
      const dir = await generateOne(browser, target.post, {
        folderName: target.folderName,
        outRoot,
        logoUri,
        phone,
        website,
        address,
        siteLabel,
      });
      console.log(`Generated Instagram post bundle: ${path.relative(projectRoot, dir)}`);
      console.log(`  - Feed (1080x1350):  ${path.relative(projectRoot, path.join(dir, 'post.png'))}`);
      console.log(`  - Story (1080x1920): ${path.relative(projectRoot, path.join(dir, 'story.png'))}`);
      console.log(`  - Caption:           ${path.relative(projectRoot, path.join(dir, 'caption.txt'))}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
