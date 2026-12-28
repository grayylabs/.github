// Draws the banners and the small marks, in the website's own type: node tools/pictures.js
//
//   node tools/pictures.js                                  the pictures in profile/
//   node tools/pictures.js ../prowl/prowl-agent/assets ../pawse/assets    also both hero.png files
//
// Needs `npm i playwright-core` and its Chromium. Mona Sans comes from Google Fonts.

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright-core');

const MARKS = fs.readFileSync(path.join(__dirname, 'marks.svg'), 'utf8');
const PROFILE = path.join(__dirname, '..', 'profile');
const [PROWL, PAWSE] = process.argv.slice(2);

const FONT = 'https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@100..112,400..800&display=block';
const CSS = `
  * { margin: 0; box-sizing: border-box; }
  .defs { position: absolute; width: 0; height: 0; }
  svg { display: block; overflow: visible; }
  b { font: 800 1em/.9 "Mona Sans"; font-stretch: 112%; letter-spacing: -.045em; word-spacing: .05em; white-space: nowrap; }
  #out { width: fit-content; }

  .banner { position: relative; overflow: hidden; width: 960px; border-radius: 24px; background: #3a3a3a; color: #fff; }

  .labs { height: 412px; padding: 38px 46px; font-size: 126px; }
  .labs b { display: block; }
  .labs svg { position: absolute; right: -52px; bottom: -74px; height: 330px; aspect-ratio: 176 / 263; fill: none; stroke: #606060; stroke-width: 1.5; stroke-linejoin: round; }

  .project { display: flex; align-items: center; height: 330px; padding-left: 58px; gap: 52px; }
  .project svg { flex: none; width: 236px; height: 236px; }
  .project b { display: block; margin-left: -.04em; font-size: 158px; }
  .project p { margin-top: 24px; font: 600 33px/1.22 "Mona Sans"; letter-spacing: -.01em; color: #cbcbcb; }

  .next { height: 250px; padding: 66px 46px 0; }
  .next b { display: block; margin-left: -.02em; font-size: 98px; }
  .next p { margin-top: 20px; font: 600 33px/1.22 "Mona Sans"; letter-spacing: -.01em; color: #cbcbcb; }
  .next svg { position: absolute; right: 54px; top: 30px; width: 200px; height: 261px; }

  .mark { padding: 2px 16px 2px 2px; }  /* the gap before the name: a space in the heading would end up in its anchor */
  .mark svg { width: 60px; height: 60px; }
  .mark .wolf { --wolf-line: 8; }
  .mark .paw { --paw-line: 46; }
  .light { color: #2a2a2a; }
  .dark { color: #fff; }
  .glare { stroke: #3a3a3a; }
`;

const mark = (id) => `<svg class="${id}"><use href="#${id}"/></svg>`;
const project = (id, name, ...line) => `<div class="banner project">${mark(id)}<div><b>${name}</b><p>${line.join('<br>')}</p></div></div>`;

const pictures = [
  [PROFILE, 'hero.png', `<div class="banner labs">${mark('ghost')}<b>We let</b><b>the dawgs</b><b>out.</b></div>`],
  [PROFILE, 'watchdawg.png', `<div class="banner next"><b>Watchdawg</b><p>Next out of the gate.</p>${mark('k9')}</div>`],
  [PROWL, 'hero.png', project('wolf', 'Prowl', 'Build the right thing,', 'not just more things.')],
  [PAWSE, 'hero.png', project('paw', 'Pawse', 'Some conversations', 'need a person.')],
];
for (const [id, name] of [['wolf', 'prowl'], ['paw', 'pawse']]) {
  for (const page of ['light', 'dark']) {
    pictures.push([PROFILE, `${name}-${page}.png`, `<div class="mark ${page}">${mark(id)}</div>`]);
  }
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 600 }, deviceScaleFactor: 2 });
  for (const [folder, file, body] of pictures) {
    if (!folder) continue;
    await page.setContent(`<!doctype html><link rel="stylesheet" href="${FONT}"><style>${CSS}</style><div class="defs">${MARKS}</div><div id="out">${body}</div>`, { waitUntil: 'networkidle' });
    const loaded = await page.evaluate(async () => { await document.fonts.ready; return document.fonts.check('800 52px "Mona Sans"') && [...document.fonts].some((f) => f.status === 'loaded'); });
    if (!loaded && body.includes('<b>')) throw new Error('Mona Sans did not load');
    const out = path.join(folder, file);
    await page.locator('#out').screenshot({ path: out, omitBackground: true });
    const { width, height } = await page.locator('#out').boundingBox();
    console.log(out, `${Math.round(width)} x ${Math.round(height)}`);
  }
  await browser.close();
})();
