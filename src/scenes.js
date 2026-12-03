// scenes.js — every scene is an original flat drawing made from rectangles,
// circles, polygons and lines. No photos, no copied artwork. Each painter
// takes (cv, x, y, w, h) and draws inside that box, scaling to its size.
import { hex } from './canvas.js';

function fx(v, w) {
  return Math.round(v * w);
}
function fy(v, h) {
  return Math.round(v * h);
}

// 1 — missile strike over a city mall at dusk.
function missile(cv, x, y, w, h) {
  const sky = hex('#2B2A4A');
  const sky2 = hex('#4A2A3A');
  cv.fillRect(x, y, w, h, sky);
  cv.fillRect(x, y + fy(0.55, h), w, h - fy(0.55, h), sky2);
  // distant skyline
  const bld = hex('#1B1B30');
  const bw = w / 9;
  for (let i = 0; i < 9; i++) {
    const bh = h * (0.22 + ((i * 37) % 20) / 100);
    cv.fillRect(x + i * bw + 1, y + h - bh, bw - 2, bh, bld);
  }
  // lit windows
  const win = hex('#FFC93C');
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 3; j++) {
      if ((i * 3 + j) % 2 === 0) {
        cv.fillRect(x + i * bw + 3 + j * 2, y + h - h * 0.2 + j * 4, 2, 2, win);
      }
    }
  }
  // explosion starburst, upper right
  const ex = x + fx(0.68, w);
  const ey = y + fy(0.3, h);
  const er = Math.max(8, Math.round(h * 0.22));
  cv.circle(ex, ey, er, hex('#FF7A00'));
  cv.circle(ex, ey, Math.round(er * 0.62), hex('#FFC93C'));
  cv.circle(ex, ey, Math.round(er * 0.3), hex('#FFF3B0'));
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    cv.line(
      ex + Math.round(Math.cos(a) * er * 0.7), ey + Math.round(Math.sin(a) * er * 0.7),
      ex + Math.round(Math.cos(a) * er * 1.5), ey + Math.round(Math.sin(a) * er * 1.5),
      hex('#FFC93C'), 2,
    );
  }
  // missile streak, upper left
  cv.line(x + fx(0.08, w), y + fy(0.08, h), x + fx(0.3, w), y + fy(0.28, h), hex('#FFFFFF'), 2);
  cv.line(x + fx(0.02, w), y + fy(0.12, h), x + fx(0.24, w), y + fy(0.32, h), hex('#FFC93C'), 1);
  // smoke
  const smoke = hex('#8A8A9A');
  cv.circle(x + fx(0.78, w), y + fy(0.42, h), Math.round(h * 0.09), smoke);
  cv.circle(x + fx(0.84, w), y + fy(0.36, h), Math.round(h * 0.07), smoke);
  cv.circle(x + fx(0.6, w), y + fy(0.5, h), Math.round(h * 0.08), smoke);
}

// 2 — storm floods a tent camp.
function tents(cv, x, y, w, h) {
  const sky = hex('#3A4A5E');
  cv.fillRect(x, y, w, h, sky);
  // storm clouds
  const cloud = hex('#5A6A7E');
  cv.circle(x + fx(0.2, w), y + fy(0.1, h), Math.round(h * 0.12), cloud);
  cv.circle(x + fx(0.32, w), y + fy(0.08, h), Math.round(h * 0.1), cloud);
  cv.circle(x + fx(0.72, w), y + fy(0.12, h), Math.round(h * 0.11), cloud);
  cv.circle(x + fx(0.84, w), y + fy(0.09, h), Math.round(h * 0.09), cloud);
  // rain
  const rain = hex('#9AB3CC');
  for (let i = 0; i < 16; i++) {
    const rx = x + ((i * 53) % 100) / 100 * w;
    const ry = y + fy(0.2, h) + ((i * 29) % 40) / 100 * h;
    cv.line(rx, ry, rx - 3, ry + 8, rain, 1);
  }
  // flood water
  const water = hex('#2E6B8A');
  cv.fillRect(x, y + fy(0.62, h), w, h - fy(0.62, h), water);
  cv.hline(x + 4, x + w - 4, y + fy(0.72, h), hex('#7FB3CC'), 1);
  cv.hline(x + w * 0.3, x + w * 0.7, y + fy(0.84, h), hex('#7FB3CC'), 1);
  // tents: white canvas, dark outline, door flap
  const tent = hex('#F2EDE0');
  const edge = hex('#5A5A5A');
  const tx = [0.08, 0.4, 0.7];
  const tw = [0.26, 0.3, 0.24];
  for (let i = 0; i < 3; i++) {
    const bx = x + fx(tx[i], w);
    const bw = fx(tw[i], w);
    const by = y + fy(0.62, h);
    const th = fy(0.34, h);
    const tri = [[bx, by], [bx + bw / 2, by - th], [bx + bw, by]];
    cv.poly(tri, tent);
    cv.polyLine(tri.concat([tri[0]]), edge, 1);
    // door flap
    cv.fillRect(bx + bw / 2 - 3, by - 10, 6, 10, hex('#8A7A55'));
  }
  // red cross on the middle tent
  const cx = x + fx(0.55, w);
  const cy = y + fy(0.42, h);
  cv.fillRect(cx - 1, cy - 6, 3, 12, hex('#C8102E'));
  cv.fillRect(cx - 6, cy - 1, 12, 3, hex('#C8102E'));
  // a small figure wading
  cv.circle(x + fx(0.2, w), y + fy(0.66, h), 3, hex('#1B1B30'));
  cv.fillRect(x + fx(0.2, w) - 2, y + fy(0.66, h) + 3, 4, 8, hex('#1B1B30'));
}

// 3 — LNG tanker struck in the Strait of Hormuz.
function tanker(cv, x, y, w, h) {
  const sky = hex('#E86A2C');
  const sky2 = hex('#F2A541');
  cv.fillRect(x, y, w, h, sky);
  cv.fillRect(x, y + fy(0.4, h), w, fy(0.2, h), sky2);
  // sun
  cv.circle(x + fx(0.82, w), y + fy(0.22, h), Math.round(h * 0.14), hex('#FFF3B0'));
  // sea
  const sea = hex('#123A5E');
  cv.fillRect(x, y + fy(0.6, h), w, h - fy(0.6, h), sea);
  cv.hline(x + 6, x + w * 0.4, y + fy(0.7, h), hex('#4A7FA5'), 1);
  cv.hline(x + w * 0.55, x + w - 6, y + fy(0.84, h), hex('#4A7FA5'), 1);
  // tanker hull
  const hullY = y + fy(0.58, h);
  cv.fillRect(x + fx(0.06, w), hullY, fx(0.72, w), fy(0.14, h), hex('#1B1B30'));
  cv.fillRect(x + fx(0.06, w), hullY + fy(0.1, h), fx(0.72, w), fy(0.04, h), hex('#8A1F1F'));
  // containers
  const cont = [hex('#C8102E'), hex('#2E7A34'), hex('#C9A227'), hex('#2E5A8A')];
  for (let i = 0; i < 4; i++) {
    cv.fillRect(x + fx(0.1 + i * 0.16, w), hullY - fy(0.12, h), fx(0.13, w), fy(0.12, h), cont[i]);
  }
  // bridge tower
  cv.fillRect(x + fx(0.72, w), hullY - fy(0.2, h), fx(0.06, w), fy(0.2, h), hex('#E8E8E8'));
  // projectile streak + fireball at the bow
  cv.line(x + fx(0.02, w), y + fy(0.05, h), x + fx(0.2, w), y + fy(0.3, h), hex('#FFFFFF'), 2);
  const fx0 = x + fx(0.22, w);
  const fy0 = y + fy(0.34, h);
  cv.circle(fx0, fy0, Math.round(h * 0.13), hex('#FF7A00'));
  cv.circle(fx0, fy0, Math.round(h * 0.07), hex('#FFC93C'));
}

// 4 — two leaders meet in Beijing.
function leaders(cv, x, y, w, h) {
  const bg = hex('#A3121F');
  cv.fillRect(x, y, w, h, bg);
  // flags behind
  cv.fillRect(x + fx(0.06, w), y + fy(0.12, h), fx(0.2, w), fy(0.3, h), hex('#DE2910'));
  cv.circle(x + fx(0.11, w), y + fy(0.2, h), 3, hex('#FFDE00'));
  cv.fillRect(x + fx(0.74, w), y + fy(0.12, h), fx(0.2, w), fy(0.3, h), hex('#FFFFFF'));
  cv.fillRect(x + fx(0.74, w), y + fy(0.12, h), fx(0.2, w), fy(0.1, h), hex('#024FA2'));
  cv.fillRect(x + fx(0.74, w), y + fy(0.32, h), fx(0.2, w), fy(0.1, h), hex('#ED1C27'));
  // table
  cv.fillRect(x, y + fy(0.72, h), w, fy(0.06, h), hex('#5E1A1A'));
  // two suited figures: smaller heads, broader shoulders
  const skin = hex('#E8B98A');
  const suit = hex('#1B1B30');
  const suit2 = hex('#2E2E44');
  for (let i = 0; i < 2; i++) {
    const cx = x + fx(i === 0 ? 0.3 : 0.7, w);
    cv.circle(cx, y + fy(0.4, h), Math.round(h * 0.09), skin);
    cv.fillRect(cx - Math.round(w * 0.11), y + fy(0.49, h), Math.round(w * 0.22), fy(0.24, h), i === 0 ? suit : suit2);
    // shirt + tie
    cv.fillRect(cx - 3, y + fy(0.49, h), 6, fy(0.1, h), hex('#FFFFFF'));
    cv.fillRect(cx - 1, y + fy(0.52, h), 2, fy(0.12, h), hex('#C8102E'));
  }
  // handshake
  cv.circle(x + fx(0.5, w), y + fy(0.62, h), 4, skin);
}

// 5 — Sudan: UAE leaves the peace group.
function sudan(cv, x, y, w, h) {
  const bg = hex('#E8D9A8');
  cv.fillRect(x, y, w, h, bg);
  // simplified Sudan outline
  const pts = [
    [0.15, 0.2], [0.45, 0.12], [0.75, 0.18], [0.85, 0.35], [0.8, 0.6],
    [0.62, 0.82], [0.4, 0.88], [0.22, 0.72], [0.12, 0.45],
  ].map(([a, b]) => [x + fx(a, w), y + fy(b, h)]);
  cv.poly(pts, hex('#C9A227'));
  cv.polyLine(pts.concat([pts[0]]), hex('#8A6D1F'), 1);
  // flag bands across the map
  cv.fillRect(x + fx(0.3, w), y + fy(0.3, h), fx(0.4, w), fy(0.08, h), hex('#C8102E'));
  cv.fillRect(x + fx(0.3, w), y + fy(0.38, h), fx(0.4, w), fy(0.08, h), hex('#FFFFFF'));
  cv.fillRect(x + fx(0.3, w), y + fy(0.46, h), fx(0.4, w), fy(0.08, h), hex('#1B1B30'));
  // green star
  const sx = x + fx(0.36, w);
  const sy = y + fy(0.42, h);
  cv.circle(sx, sy, 3, hex('#2E7A34'));
  // exit arrow
  cv.line(x + fx(0.62, w), y + fy(0.68, h), x + fx(0.85, w), y + fy(0.68, h), hex('#C8102E'), 2);
  cv.line(x + fx(0.85, w), y + fy(0.68, h), x + fx(0.78, w), y + fy(0.6, h), hex('#C8102E'), 2);
  cv.line(x + fx(0.85, w), y + fy(0.68, h), x + fx(0.78, w), y + fy(0.76, h), hex('#C8102E'), 2);
}

// 6 — the world tops 2C: thermometer + globe.
function thermometer(cv, x, y, w, h) {
  const bg = hex('#7FB3CC');
  cv.fillRect(x, y, w, h, bg);
  // sun
  cv.circle(x + fx(0.82, w), y + fy(0.2, h), Math.round(h * 0.13), hex('#FFC93C'));
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    cv.line(
      x + fx(0.82, w) + Math.round(Math.cos(a) * h * 0.18), y + fy(0.2, h) + Math.round(Math.sin(a) * h * 0.18),
      x + fx(0.82, w) + Math.round(Math.cos(a) * h * 0.26), y + fy(0.2, h) + Math.round(Math.sin(a) * h * 0.26),
      hex('#FFC93C'), 2,
    );
  }
  // globe
  const gx = x + fx(0.32, w);
  const gy = y + fy(0.55, h);
  const gr = Math.round(h * 0.3);
  cv.circle(gx, gy, gr, hex('#2E5A8A'));
  cv.circle(gx - Math.round(gr * 0.3), gy - Math.round(gr * 0.25), Math.round(gr * 0.32), hex('#2E7A34'));
  cv.circle(gx + Math.round(gr * 0.35), gy + Math.round(gr * 0.3), Math.round(gr * 0.28), hex('#2E7A34'));
  cv.circle(gx, gy, gr, hex('#FFFFFF'), false);
  // thermometer, right
  const tx = x + fx(0.68, w);
  const ty0 = y + fy(0.18, h);
  const ty1 = y + fy(0.82, h);
  cv.fillRect(tx - 4, ty0, 8, ty1 - ty0, hex('#FFFFFF'));
  cv.circle(tx, ty1, 9, hex('#FFFFFF'));
  cv.fillRect(tx - 2, ty0 + Math.round((ty1 - ty0) * 0.12), 4, ty1 - ty0 - Math.round((ty1 - ty0) * 0.12), hex('#C8102E'));
  cv.circle(tx, ty1, 6, hex('#C8102E'));
  // red mark line past the top
  cv.hline(tx - 9, tx + 9, ty0 + Math.round((ty1 - ty0) * 0.12), hex('#C8102E'), 2);
}

// 7 — parliament building with Israeli flag.
function parliament(cv, x, y, w, h) {
  const bg = hex('#BFD3E6');
  cv.fillRect(x, y, w, h, bg);
  // flag on a pole, left
  cv.line(x + fx(0.12, w), y + fy(0.15, h), x + fx(0.12, w), y + fy(0.6, h), hex('#5A5A5A'), 1);
  cv.fillRect(x + fx(0.13, w), y + fy(0.15, h), fx(0.16, w), fy(0.16, h), hex('#FFFFFF'));
  cv.fillRect(x + fx(0.13, w), y + fy(0.15, h), fx(0.16, w), 2, hex('#2E5A8A'));
  cv.fillRect(x + fx(0.13, w), y + fy(0.29, h), fx(0.16, w), 2, hex('#2E5A8A'));
  cv.circle(x + fx(0.21, w), y + fy(0.23, h), 2, hex('#2E5A8A'));
  // building
  const bx = x + fx(0.3, w);
  const bw = fx(0.6, w);
  const by = y + fy(0.78, h);
  cv.fillRect(bx, y + fy(0.42, h), bw, by - (y + fy(0.42, h)), hex('#F2EDE0'));
  // dome
  cv.circle(bx + bw / 2, y + fy(0.42, h), Math.round(bw * 0.22), hex('#C9A227'));
  cv.fillRect(bx + bw / 2 - 2, y + fy(0.28, h), 4, fy(0.14, h), hex('#C9A227'));
  // columns
  for (let i = 0; i < 5; i++) {
    cv.fillRect(bx + 4 + i * ((bw - 8) / 5), y + fy(0.52, h), 4, by - (y + fy(0.52, h)), hex('#8A7A55'));
  }
  // steps
  cv.fillRect(bx - 4, by, bw + 8, 3, hex('#8A7A55'));
  cv.fillRect(bx - 8, by + 3, bw + 16, 3, hex('#6B5B3E'));
}

// 8 — West Bank church, cross on top, smoke from arson.
function church(cv, x, y, w, h) {
  const bg = hex('#4A3A5E');
  cv.fillRect(x, y, w, h, bg);
  // stars
  for (let i = 0; i < 6; i++) {
    cv.set(x + ((i * 37) % 90) / 100 * w, y + ((i * 23) % 30) / 100 * h, hex('#FFF3B0'));
  }
  // church body
  const bx = x + fx(0.2, w);
  const bw = fx(0.6, w);
  const by = y + fy(0.85, h);
  cv.fillRect(bx, y + fy(0.5, h), bw, by - (y + fy(0.5, h)), hex('#F2EDE0'));
  // roof
  cv.poly([
    [bx - 4, y + fy(0.5, h)], [bx + bw / 2, y + fy(0.3, h)], [bx + bw + 4, y + fy(0.5, h)],
  ], hex('#8A1F1F'));
  // bell tower
  cv.fillRect(bx + bw - fx(0.14, w), y + fy(0.28, h), fx(0.14, w), by - (y + fy(0.28, h)), hex('#E8E0CC'));
  cv.poly([
    [bx + bw - fx(0.14, w) - 2, y + fy(0.28, h)],
    [bx + bw - fx(0.07, w), y + fy(0.14, h)],
    [bx + bw + 2, y + fy(0.28, h)],
  ], hex('#8A1F1F'));
  // cross
  const cx = bx + bw - fx(0.07, w);
  cv.fillRect(cx - 1, y + fy(0.02, h), 2, fy(0.14, h), hex('#FFC93C'));
  cv.fillRect(cx - 4, y + fy(0.06, h), 8, 2, hex('#FFC93C'));
  // arched door + window
  cv.fillRect(bx + bw / 2 - 5, y + fy(0.68, h), 10, by - (y + fy(0.68, h)), hex('#5E3A1A'));
  cv.fillRect(bx + 6, y + fy(0.58, h), 6, 8, hex('#FFC93C'));
  // smoke wisps
  const smoke = hex('#9A9AA8');
  cv.circle(x + fx(0.78, w), y + fy(0.4, h), 5, smoke);
  cv.circle(x + fx(0.84, w), y + fy(0.3, h), 4, smoke);
  cv.circle(x + fx(0.72, w), y + fy(0.5, h), 4, smoke);
}

// 9 — Riyadh office tower hit by debris.
function tower(cv, x, y, w, h) {
  const bg = hex('#2B3A55');
  cv.fillRect(x, y, w, h, bg);
  // dusk band
  cv.fillRect(x, y + fy(0.55, h), w, fy(0.2, h), hex('#E86A2C'));
  // tower (Kingdom-Centre style: tall slab with arch cut-out at top)
  const bx = x + fx(0.34, w);
  const bw = fx(0.32, w);
  const by = y + fy(0.88, h);
  cv.fillRect(bx, y + fy(0.12, h), bw, by - (y + fy(0.12, h)), hex('#7FA8C9'));
  // glass lines
  for (let i = 1; i < 6; i++) {
    cv.hline(bx + 2, bx + bw - 2, y + fy(0.12, h) + i * Math.round((by - (y + fy(0.12, h))) / 6), hex('#4A7FA5'), 1);
  }
  // arch cut-out
  cv.circle(bx + bw / 2, y + fy(0.2, h), Math.round(bw * 0.2), bg);
  // side buildings
  cv.fillRect(x + fx(0.08, w), y + fy(0.55, h), fx(0.18, w), by - (y + fy(0.55, h)), hex('#1B2A44'));
  cv.fillRect(x + fx(0.74, w), y + fy(0.62, h), fx(0.18, w), by - (y + fy(0.62, h)), hex('#1B2A44'));
  // debris streaks + sparks
  cv.line(x + fx(0.6, w), y + fy(0.1, h), x + fx(0.75, w), y + fy(0.35, h), hex('#FFC93C'), 2);
  cv.line(x + fx(0.7, w), y + fy(0.05, h), x + fx(0.8, w), y + fy(0.28, h), hex('#FFFFFF'), 1);
  cv.circle(x + fx(0.76, w), y + fy(0.38, h), 4, hex('#FF7A00'));
  cv.circle(x + fx(0.76, w), y + fy(0.38, h), 2, hex('#FFC93C'));
}

// 10 — gavel and phone (court vs Grok).
function gavel(cv, x, y, w, h) {
  const bg = hex('#1B2F55');
  cv.fillRect(x, y, w, h, bg);
  // phone, right
  const px = x + fx(0.58, w);
  const pw = fx(0.3, w);
  const py = y + fy(0.14, h);
  const ph = fy(0.72, h);
  cv.fillRect(px, py, pw, ph, hex('#0A0A14'));
  cv.fillRect(px + 2, py + 2, pw - 4, ph - 4, hex('#2E7AC9'));
  // chat bubbles on the phone
  cv.fillRect(px + 5, py + 8, pw - 12, 8, hex('#FFFFFF'));
  cv.fillRect(px + 5, py + 20, pw - 18, 8, hex('#BFD3E6'));
  cv.fillRect(px + 5, py + 32, pw - 14, 8, hex('#FFFFFF'));
  // gavel, left
  const gx = x + fx(0.14, w);
  const gy = y + fy(0.42, h);
  cv.fillRect(gx, gy - 5, fx(0.34, w), 10, hex('#8A5A2B'));
  cv.fillRect(gx - 4, gy - 8, 8, 16, hex('#6B4423'));
  cv.fillRect(gx + fx(0.34, w) - 4, gy - 8, 8, 16, hex('#6B4423'));
  cv.line(gx + fx(0.17, w), gy + 5, gx + fx(0.3, w), gy + fy(0.3, h), hex('#A8763E'), 3);
  // sound block
  cv.fillRect(x + fx(0.28, w), y + fy(0.72, h), fx(0.2, w), 6, hex('#5E3A1A'));
}

// 11 — US Capitol dome.
function capitol(cv, x, y, w, h) {
  const bg = hex('#1B2F55');
  cv.fillRect(x, y, w, h, bg);
  // flag
  cv.line(x + fx(0.12, w), y + fy(0.14, h), x + fx(0.12, w), y + fy(0.5, h), hex('#C8C8C8'), 1);
  cv.fillRect(x + fx(0.13, w), y + fy(0.14, h), fx(0.14, w), fy(0.14, h), hex('#C8102E'));
  cv.fillRect(x + fx(0.13, w), y + fy(0.17, h), fx(0.14, w), 2, hex('#FFFFFF'));
  cv.fillRect(x + fx(0.13, w), y + fy(0.22, h), fx(0.14, w), 2, hex('#FFFFFF'));
  // dome
  const cx = x + fx(0.55, w);
  const domeY = y + fy(0.5, h);
  cv.circle(cx, domeY, Math.round(w * 0.17), hex('#F2EDE0'));
  cv.fillRect(cx - 2, y + fy(0.2, h), 4, fy(0.3, h), hex('#F2EDE0'));
  cv.circle(cx, y + fy(0.2, h), 3, hex('#FFC93C'));
  // wings
  cv.fillRect(x + fx(0.2, w), domeY, fx(0.7, w), fy(0.16, h), hex('#E8E0CC'));
  cv.fillRect(x + fx(0.2, w), domeY + fy(0.16, h), fx(0.7, w), fy(0.1, h), hex('#D8CFC0'));
  // columns
  for (let i = 0; i < 6; i++) {
    cv.fillRect(x + fx(0.24, w) + i * fx(0.1, w), domeY + 2, 3, fy(0.14, h), hex('#8A7A55'));
  }
  // steps
  cv.fillRect(x + fx(0.16, w), y + fy(0.8, h), fx(0.78, w), 3, hex('#8A7A55'));
}

// 12 — cricket: batsman, stumps, ball.
function cricket(cv, x, y, w, h) {
  const bg = hex('#7FB069');
  cv.fillRect(x, y, w, h, bg);
  // crowd band
  cv.fillRect(x, y, w, fy(0.16, h), hex('#1B2F55'));
  for (let i = 0; i < 12; i++) {
    cv.circle(x + 4 + i * Math.round(w / 12), y + fy(0.08, h), 2, [hex('#FFC93C'), hex('#C8102E'), hex('#FFFFFF')][i % 3]);
  }
  // pitch
  cv.fillRect(x + fx(0.08, w), y + fy(0.16, h), fx(0.84, w), fy(0.68, h), hex('#D8C9A3'));
  cv.fillRect(x + fx(0.08, w), y + fy(0.16, h), fx(0.84, w), 2, hex('#FFFFFF'));
  cv.fillRect(x + fx(0.08, w), y + fy(0.82, h), fx(0.84, w), 2, hex('#FFFFFF'));
  // stumps
  const sx = x + fx(0.8, w);
  const sy = y + fy(0.62, h);
  for (let i = 0; i < 3; i++) {
    cv.fillRect(sx + i * 4, sy - 14, 2, 14, hex('#FFC93C'));
  }
  cv.fillRect(sx, sy - 16, 10, 2, hex('#FFC93C'));
  // batsman silhouette
  const bx = x + fx(0.42, w);
  const by = y + fy(0.62, h);
  cv.circle(bx, by - 26, 6, hex('#1B1B30'));
  cv.fillRect(bx - 5, by - 20, 10, 20, hex('#1B1B30'));
  cv.fillRect(bx - 5, by, 4, 12, hex('#1B1B30'));
  cv.fillRect(bx + 1, by, 4, 12, hex('#1B1B30'));
  // bat
  cv.line(bx + 4, by - 14, bx + 16, by + 6, hex('#8A5A2B'), 3);
  // ball with motion line
  cv.line(x + fx(0.12, w), y + fy(0.3, h), x + fx(0.26, w), y + fy(0.42, h), hex('#FFFFFF'), 1);
  cv.circle(x + fx(0.28, w), y + fy(0.44, h), 4, hex('#C8102E'));
}

// 13 — markets chart: candles + rising gold line.
function chart(cv, x, y, w, h) {
  const bg = hex('#0F1D38');
  cv.fillRect(x, y, w, h, bg);
  // grid
  for (let i = 1; i < 4; i++) {
    cv.hline(x + 4, x + w - 4, y + (h * i) / 4, hex('#1B2F55'), 1);
  }
  // candles
  const up = hex('#2E9E4F');
  const dn = hex('#C8102E');
  const n = 7;
  for (let i = 0; i < n; i++) {
    const cx = x + fx(0.08 + i * 0.13, w);
    const top = y + fy(0.55 - i * 0.05 - (i % 2) * 0.04, h);
    const bot = top + fy(0.16, h);
    const col = i === 2 || i === 5 ? dn : up;
    cv.fillRect(cx, top, 5, bot - top, col);
    cv.line(cx + 2, top - 5, cx + 2, bot + 4, col, 1);
  }
  // rising gold line
  const pts = [];
  for (let i = 0; i <= 6; i++) {
    pts.push([x + fx(0.06 + i * 0.15, w), y + fy(0.72 - i * 0.085, h)]);
  }
  cv.polyLine(pts, hex('#FFC93C'), 2);
  // arrow head at the end
  const last = pts[pts.length - 1];
  cv.line(last[0], last[1], last[0] - 7, last[1] + 1, hex('#FFC93C'), 2);
  cv.line(last[0], last[1], last[0] - 2, last[1] + 7, hex('#FFC93C'), 2);
}

export const SCENES = {
  missile, tents, tanker, leaders, sudan, thermometer,
  parliament, church, tower, gavel, capitol, cricket, chart,
};

export function paintScene(cv, name, x, y, w, h) {
  const fn = SCENES[name];
  if (!fn) return;
  // clip: scenes draw only inside their box (painters already stay inside).
  fn(cv, x, y, w, h);
  cv.rect(x, y, w, h, hex('#0F1D38'), 1);
}
