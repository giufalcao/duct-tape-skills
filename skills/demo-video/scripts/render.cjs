#!/usr/bin/env node
// Renders a page that has window.DURATION and window.seek(t) into an MP4. The page gets no network,
// except Google Fonts with --web-fonts.
// node render.cjs film.html out.mp4 [--audio track.mp3] [--web-fonts] [--fps 30] [--max 45]
const fs = require('fs');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const { createRequire } = require('module');
const { pathToFileURL } = require('url');

function fail(message) { console.error('render: ' + message); process.exit(1); }

const webFonts = process.argv.includes('--web-fonts');
const args = process.argv.slice(2).filter(a => a !== '--web-fonts');
const opt = { fps: 30, max: 45, audio: null };
const files = [];
for (let i = 0; i < args.length; i++) {
  const key = args[i].replace(/^--/, '');
  if (args[i].startsWith('--')) {
    if (!(key in opt) || args[i + 1] === undefined) fail('unknown or empty option ' + args[i]);
    opt[key] = key === 'audio' ? args[++i] : Number(args[++i]);
  } else files.push(args[i]);
}
const [page_, out] = files;
if (!page_ || !out || !out.endsWith('.mp4')) fail('usage: render.cjs film.html out.mp4 [--audio file] [--fps 30] [--max 45]');
if (!fs.existsSync(page_)) fail('no such file: ' + page_);
if (opt.audio && !fs.existsSync(opt.audio)) fail('no such file: ' + opt.audio);
if (!(opt.fps > 0 && opt.max > 0)) fail('--fps and --max must be positive numbers');

// Playwright from the working folder first, then from wherever Node finds it.
function loadPlaywright() {
  for (const load of [createRequire(path.join(process.cwd(), '_')), require]) {
    try { return load('playwright'); } catch {}
  }
  fail('Playwright not found. Install it: npm install playwright && npx playwright install chromium');
}

(async () => {
  const browser = await loadPlaywright().chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    const problems = [];
    page.on('pageerror', e => problems.push(e.message));
    page.on('requestfailed', r => problems.push('could not load ' + r.url()));
    const fontHost = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
    await page.route(/^(?!file:|data:|blob:)/, route =>
      webFonts && fontHost.test(route.request().url()) ? route.continue() : route.abort());
    await page.goto(pathToFileURL(path.resolve(page_)).href, { waitUntil: 'load' });
    await page.evaluate(async () => {
      await window.ready;
      await document.fonts.ready;
      await Promise.all([...document.images].map(i => i.decode().catch(() => {
        throw new Error('broken image: ' + i.getAttribute('src'));
      })));
    });
    const duration = await page.evaluate(() => window.DURATION);
    if (!(duration > 0) || !(await page.evaluate(() => typeof window.seek === 'function'))) {
      fail('the page must set window.DURATION and window.seek(t)');
    }
    if (duration > opt.max) fail(`video is ${duration} s, the limit is ${opt.max} s`);
    const frames = Math.round(duration * opt.fps);

    const ff = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(opt.fps), '-i', '-'];
    if (opt.audio) {
      ff.push('-i', opt.audio, '-af', `apad,afade=t=out:st=${Math.max(0, duration - 1.5)}:d=1.5`, '-c:a', 'aac', '-b:a', '192k');
    }
    ff.push('-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
      '-t', String(frames / opt.fps), out);
    const encoder = spawn('ffmpeg', ff, { stdio: ['pipe', 'ignore', 'inherit'] });
    const done = new Promise((resolve, reject) => {
      encoder.on('error', () => reject(new Error('ffmpeg not found')));
      encoder.on('close', code => code ? reject(new Error('ffmpeg exited with ' + code)) : resolve());
    });
    encoder.stdin.on('error', () => {});

    for (let f = 0; f < frames; f++) {
      const t = f / opt.fps;
      await page.evaluate(async t => {
        await window.seek(t);
        for (const a of document.getAnimations()) { a.pause(); a.currentTime = t * 1000; }
      }, t);
      if (problems.length) throw new Error(problems.join('\n'));
      const shot = await page.screenshot({ type: 'jpeg', quality: 95 });
      if (!encoder.stdin.write(shot)) await Promise.race([new Promise(r => encoder.stdin.once('drain', r)), done]);
    }
    encoder.stdin.end();
    await done;

    // One frame every 3 seconds, to check by eye.
    const count = Math.max(1, Math.floor((duration - 1.5) / 3) + 1);
    const cols = Math.min(4, count);
    const sheet = out.replace(/\.mp4$/, '.sheet.png');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', out, '-vf',
      `select='not(mod(n-${Math.round(1.5 * opt.fps)}\\,${Math.round(3 * opt.fps)}))',scale=640:-1,tile=${cols}x${Math.ceil(count / cols)}`,
      '-frames:v', '1', sheet]);
    const info = execFileSync('ffprobe', ['-v', 'error', '-show_entries',
      'stream=codec_name,width,height,r_frame_rate:format=duration', '-of', 'compact', out]).toString().trim();
    console.log(info);
    console.log('wrote ' + out + ' and ' + sheet);
  } finally {
    await browser.close();
  }
})().catch(e => fail(e.message));
