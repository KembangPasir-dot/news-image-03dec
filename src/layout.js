// layout.js — the whole front page, top to bottom, in the winners' structure:
// masthead, giant date, red subhead, 6-number stat bar, region strip, UTC
// timeline, 3 leads + world map, 10 picture cards, ALSO list, DATE CHECK,
// status legend. All counts are computed from the story data.
import { Canvas, hex } from './canvas.js';
import { textWidth, wrapText, ellipsize } from './font.js';
import {
  DATE_LINE, SUBHEAD, STATS, TIMELINE, STORIES, PINS, MAP_LEGEND,
  DATE_CHECK_LEFT_OUT, DATE_CHECK_UNPROVEN, counts, regionCounts,
} from './stories.js';
import { paintScene } from './scenes.js';
import { drawMap } from './map.js';

export const W = 1024;
export const H = 1024;
const MARGIN = 8;
const CONTENT_W = W - MARGIN * 2;

const PAPER = hex('#F6EFDC');
const NAVY = hex('#0F1D38');
const NAVY2 = hex('#1B2F55');
const RED = hex('#C8102E');
const GOLD = hex('#C9A227');
const INK = hex('#141414');
const GREY = hex('#5A5A5A');
const WHITE = hex('#FFFFFF');
const CREAM_LINE = hex('#D8CFC0');

const STATUS_COLORS = {
  OFFICIAL: hex('#1B3A6B'),
  CONFIRMED: hex('#1E7A34'),
  REPORTED: hex('#B7791F'),
  CLAIM: hex('#C8102E'),
};

const REGION_SHORT = {
  'RUSSIA-UKRAINE': 'RUS-UKR',
  'MIDDLE EAST': 'MIDEAST',
  'E ASIA': 'E ASIA',
  'SUB-SAHARAN AFRICA': 'S-S AFRICA',
  GLOBAL: 'GLOBAL',
  'N AMERICA': 'N AMER',
  OCEANIA: 'OCEANIA',
  'S ASIA': 'S ASIA',
  'SE ASIA': 'SE ASIA',
  'W EUROPE': 'W EUROPE',
  'N AFRICA': 'N AFRICA',
  'S AMERICA': 'S AMER',
  'C AMERICA': 'C AMER',
};

const REGION_COLORS = {
  'RUSSIA-UKRAINE': hex('#6B3A7A'),
  'MIDDLE EAST': hex('#8A1F1F'),
  'E ASIA': hex('#C8102E'),
  'SUB-SAHARAN AFRICA': hex('#2E7A34'),
  GLOBAL: hex('#0F1D38'),
  'N AMERICA': hex('#2E5A8A'),
  OCEANIA: hex('#0E7A6B'),
  'S ASIA': hex('#B7791F'),
  'SE ASIA': hex('#7A5A00'),
  'W EUROPE': hex('#1B3A6B'),
  'N AFRICA': hex('#8A6D1F'),
  'S AMERICA': hex('#5A3A8A'),
  'C AMERICA': hex('#3A6B1B'),
};

// Small status badge. Returns width drawn.
function badge(cv, x, y, status) {
  const w = textWidth(status, 1) + 8;
  const h = 11;
  cv.fillRect(x, y, w, h, STATUS_COLORS[status]);
  cv.text(x + 4, y + 2, status, { scale: 1, color: WHITE, bold: true });
  return w;
}

export function renderPage() {
  const cv = new Canvas(W, H, PAPER);
  const c = counts();
  let y = 0;

  // ---- 1. Masthead ----
  cv.fillRect(0, y, W, 30, NAVY);
  cv.text(MARGIN + 2, y + 8, 'THE WORLD ON ONE PAGE', { scale: 2, color: GOLD, bold: true });
  const mastRight = `${c.stories} DATED STORIES · ${c.regions} REGIONS · ${c.fields} FIELDS · ALL FROM THURSDAY 3 DECEMBER 2026`;
  cv.textRight(W - MARGIN - 2, y + 11, mastRight, { scale: 1, color: WHITE });
  y += 30;

  // ---- 2. Giant date ----
  cv.textCenter(W / 2, y + 12, DATE_LINE, { scale: 6, color: INK, bold: true, tracking: 2 });
  y += 76;

  // ---- 3. Red subhead: the 3 biggest stories ----
  cv.textCenter(W / 2, y + 2, SUBHEAD, { scale: 2, color: RED, bold: true });
  y += 26;

  // ---- 4. Stat bar: 6 big numbers ----
  const statY = y;
  cv.fillRect(0, statY, W, 54, NAVY2);
  const cellW = W / 6;
  for (let i = 0; i < STATS.length; i++) {
    const cx = i * cellW;
    cv.textCenter(cx + cellW / 2, statY + 6, STATS[i].n, { scale: 3, color: GOLD, bold: true });
    const labelLines = wrapText(STATS[i].label, cellW - 12, 1);
    let ly = statY + 32;
    for (const ln of labelLines.slice(0, 2)) {
      cv.textCenter(cx + cellW / 2, ly, ln, { scale: 1, color: WHITE });
      ly += 9;
    }
    if (i > 0) cv.vline(cx, statY + 6, statY + 48, hex('#3A4A6B'), 1);
  }
  y += 54;

  // ---- 5. Region count strip ----
  const regY = y;
  let rx = MARGIN;
  for (const [region, count] of regionCounts()) {
    const label = `${REGION_SHORT[region]} ${count}`;
    const w = textWidth(label, 1) + 10;
    cv.fillRect(rx, regY + 4, w, 14, REGION_COLORS[region]);
    cv.text(rx + 5, regY + 7, label, { scale: 1, color: WHITE, bold: true });
    rx += w + 4;
  }
  cv.text(rx + 2, regY + 7, `= ${c.stories}`, { scale: 1, color: INK, bold: true });
  y += 22;

  // ---- 6. UTC timeline strip ----
  const tlY = y;
  cv.fillRect(0, tlY, W, 26, NAVY);
  cv.text(MARGIN + 2, tlY + 9, 'THU IN UTC', { scale: 1, color: GOLD, bold: true });
  let tx = MARGIN + 2 + textWidth('THU IN UTC', 1) + 14;
  for (const ev of TIMELINE) {
    cv.text(tx, tlY + 9, ev.t, { scale: 1, color: GOLD, bold: true });
    tx += textWidth(ev.t, 1) + 4;
    cv.text(tx, tlY + 9, ev.label, { scale: 1, color: WHITE });
    tx += textWidth(ev.label, 1) + 10;
  }
  y += 26;

  // ---- 7. Three leads (left) + world map (right) ----
  const leadY = y + 4;
  const leadW = 243;
  const leadGap = 8;
  const mapW = 249;
  const mapX = MARGIN + 3 * leadW + 3 * leadGap;
  const leadH = 272;
  const leads = STORIES.slice(0, 3);
  for (let i = 0; i < 3; i++) {
    const s = leads[i];
    const lx = MARGIN + i * (leadW + leadGap);
    // scene
    paintScene(cv, s.scene, lx, leadY, leadW, 124);
    // number badge on the scene
    cv.circle(lx + 14, leadY + 14, 11, NAVY);
    cv.circle(lx + 14, leadY + 14, 11, WHITE, false);
    cv.text(lx + 14 - 3, leadY + 10, String(s.n), { scale: 2, color: WHITE, bold: true });
    // kicker + status
    const ky = leadY + 126;
    cv.text(lx, ky, s.kicker, { scale: 1, color: RED, bold: true });
    badge(cv, lx + leadW - (textWidth(s.status, 1) + 8), ky - 1, s.status);
    // headline, up to 3 lines at scale 3
    const hl = wrapText(s.headline, leadW, 3).slice(0, 3);
    let hy = ky + 14;
    for (const ln of hl) {
      cv.text(lx, hy, ln, { scale: 3, color: INK, bold: true });
      hy += 24;
    }
    // body, up to 3 lines
    const bl = wrapText(s.body, leadW, 1).slice(0, 3);
    let by = ky + 14 + 3 * 24 + 4;
    for (const ln of bl) {
      cv.text(lx, by, ln, { scale: 1, color: INK });
      by += 9;
    }
    // WHY IT MATTERS, up to 2 lines
    let wy = by + 3;
    const wl = wrapText(`WHY IT MATTERS ${s.why}`, leadW, 1).slice(0, 2);
    for (const ln of wl) {
      if (ln.startsWith('WHY IT MATTERS')) {
        cv.text(lx, wy, 'WHY IT MATTERS', { scale: 1, color: RED, bold: true });
        cv.text(lx + textWidth('WHY IT MATTERS ', 1), wy, ln.slice('WHY IT MATTERS '.length), { scale: 1, color: INK });
      } else {
        cv.text(lx, wy, ln, { scale: 1, color: INK });
      }
      wy += 9;
    }
    // sources
    cv.text(lx, wy + 2, s.sources, { scale: 1, color: GREY });
  }
  // map column
  cv.text(mapX, leadY, 'WHERE IT HAPPENED', { scale: 1, color: NAVY, bold: true });
  cv.textRight(mapX + mapW, leadY, 'pins = story numbers', { scale: 1, color: GREY });
  drawMap(cv, mapX, leadY + 13, mapW, 132, PINS);
  let ly = leadY + 13 + 132 + 5;
  for (let r = 0; r < 7; r++) {
    for (let cc = 0; cc < 2; cc++) {
      const entry = MAP_LEGEND[r * 2 + cc];
      if (!entry) continue;
      cv.text(mapX + cc * 126, ly, entry, { scale: 1, color: INK });
    }
    ly += 9;
  }
  y = leadY + leadH;

  // ---- 8. Picture grid: 10 cards, 5 cols x 2 rows ----
  const pics = STORIES.slice(3, 13);
  const gridY = y + 4;
  const cardW = 198;
  const cardH = 128;
  const cardGapX = 4;
  const cardGapY = 4;
  for (let i = 0; i < 10; i++) {
    const s = pics[i];
    const col = i % 5;
    const row = Math.floor(i / 5);
    const cx = MARGIN + col * (cardW + cardGapX);
    const cy = gridY + row * (cardH + cardGapY);
    // scene
    paintScene(cv, s.scene, cx, cy, cardW, 56);
    // number badge on the scene
    cv.circle(cx + 9, cy + 9, 7, NAVY);
    cv.circle(cx + 9, cy + 9, 7, WHITE, false);
    const num = String(s.n);
    cv.text(cx + 9 - Math.floor((num.length * 6 - 1) / 2), cy + 6, num, { scale: 1, color: WHITE, bold: true });
    // kicker + status
    const ky = cy + 60;
    cv.text(cx, ky, s.kicker, { scale: 1, color: RED, bold: true });
    badge(cv, cx + cardW - (textWidth(s.status, 1) + 8), ky - 1, s.status);
    // headline, up to 2 lines at scale 2
    const hl = wrapText(s.headline, cardW, 2).slice(0, 2);
    let hy = ky + 13;
    for (const ln of hl) {
      cv.text(cx, hy, ln, { scale: 2, color: INK, bold: true });
      hy += 15;
    }
    // body, up to 2 lines
    const bl = wrapText(s.body, cardW, 1).slice(0, 2);
    let by = ky + 13 + 2 * 15 + 2;
    for (const ln of bl) {
      cv.text(cx, by, ln, { scale: 1, color: INK });
      by += 8;
    }
    // sources
    cv.text(cx, by + 1, s.sources, { scale: 1, color: GREY });
  }
  y = gridY + 2 * cardH + cardGapY;

  // ---- 9. ALSO list, full width, 3 columns ----
  const alsoY = y + 4;
  cv.text(MARGIN, alsoY, 'ALSO ON THURSDAY 3 DECEMBER', { scale: 1, color: NAVY, bold: true });
  cv.textRight(W - MARGIN, alsoY, '35 MORE DATED STORIES, EACH WITH ITS SOURCE', { scale: 1, color: GREY });
  cv.hline(MARGIN, W - MARGIN, alsoY + 11, CREAM_LINE, 1);
  const also = STORIES.slice(13);
  const cols = 3;
  const colW = Math.floor((CONTENT_W - (cols - 1) * 10) / cols);
  const perCol = Math.ceil(also.length / cols);
  for (let cc = 0; cc < cols; cc++) {
    const cx = MARGIN + cc * (colW + 10);
    const items = also.slice(cc * perCol, (cc + 1) * perCol);
    let iy = alsoY + 16;
    for (const s of items) {
      const numW = textWidth(`${s.n} `, 1);
      cv.text(cx, iy, `${s.n}`, { scale: 1, color: RED, bold: true });
      const src = ` (${s.sources})`;
      const head = ellipsize(s.headline, colW - numW - textWidth(src, 1), 1);
      cv.text(cx + numW, iy, head, { scale: 1, color: INK });
      cv.text(cx + numW + textWidth(head, 1), iy, src, { scale: 1, color: GREY });
      iy += 11;
    }
  }
  y = alsoY + 16 + perCol * 11 + 2;

  // ---- 10. DATE CHECK ----
  const dcY = y + 2;
  cv.rect(MARGIN, dcY, CONTENT_W, 48, RED, 2);
  cv.text(MARGIN + 6, dcY + 5, 'DATE CHECK', { scale: 1, color: RED, bold: true });
  const dcLines = [
    ...wrapText(DATE_CHECK_LEFT_OUT, CONTENT_W - 12, 1).slice(0, 2),
    ...wrapText(DATE_CHECK_UNPROVEN, CONTENT_W - 12, 1).slice(0, 1),
  ].slice(0, 3);
  let dy = dcY + 16;
  for (const ln of dcLines) {
    cv.text(MARGIN + 6, dy, ln, { scale: 1, color: INK });
    dy += 9;
  }
  y = dcY + 48;

  // ---- 11. Footer legend ----
  const ftY = y + 4;
  let fx = MARGIN;
  const defs = [
    ['OFFICIAL', "an authority's own word"],
    ['CONFIRMED', '2+ outlets'],
    ['REPORTED', 'one outlet or monitor'],
    ['CLAIM', "one side's word, unverified"],
  ];
  for (const [status, def] of defs) {
    const bw = badge(cv, fx, ftY + 1, status);
    cv.text(fx + bw + 4, ftY + 3, def, { scale: 1, color: GREY });
    fx += bw + 4 + textWidth(def, 1) + 14;
  }
  cv.textRight(W - MARGIN, ftY + 3, 'times UTC · scenes are drawings, not photos', { scale: 1, color: GREY });
  y = ftY + 14;

  return { cv, usedHeight: y };
}
