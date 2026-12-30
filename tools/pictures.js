// Draws the banner and the small marks in profile/, in the website's own type: node tools/pictures.js
//
// Needs `npm i playwright-core` and its Chromium. Mona Sans comes from Google Fonts.

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright-core');

const MARKS = fs.readFileSync(path.join(__dirname, 'marks.svg'), 'utf8');
const PROFILE = path.join(__dirname, '..', 'profile');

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

  .mark { padding: 2px 16px 2px 2px; }  /* the gap before the name: a space in the heading would end up in its anchor */
  .mark svg { width: 60px; height: 60px; }
  .mark .wolf { --wolf-line: 8; }
  .mark .paw { --paw-line: 46; }
  .light { color: #2a2a2a; }
  .dark { color: #fff; }
  .glare { stroke: none; }  /* too fine to see at this size */
`;

const mark = (id) => `<svg class="${id}"><use href="#${id}"/></svg>`;

const pictures = [
  [PROFILE, 'hero.png', `<div class="banner labs">${mark('ghost')}<b>We let</b><b>the dawgs</b><b>out.</b></div>`],
];
for (const [id, name] of [['k9', 'watchdawg'], ['wolf', 'prowl'], ['paw', 'pawse']]) {
  for (const page of ['light', 'dark']) {
    pictures.push([PROFILE, `${name}-${page}.png`, `<div class="mark ${page}">${mark(id)}</div>`]);
  }
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 600 }, deviceScaleFactor: 2 });
  for (const [folder, file, body] of pictures) {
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
