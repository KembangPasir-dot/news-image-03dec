// canvas.js — a tiny RGB pixel buffer with flat drawing primitives and the
// bitmap-font text renderer. No randomness, no I/O: same calls, same pixels.
import { glyphsFor, textWidth, GLYPH_W, GLYPH_H } from './font.js';

// Colours are packed 0xRRGGBB ints.
export function rgb(r, g, b) {
  return ((r & 0xff) << 16) | ((g & 0xff) << 8) | (b & 0xff);
}
export function hex(s) {
  return parseInt(s.replace('#', ''), 16);
}

export class Canvas {
  constructor(width, height, bg) {
    this.w = width;
    this.h = height;
    this.buf = new Uint8Array(width * height * 3);
    this.fill(bg);
  }

  fill(color) {
    const r = (color >> 16) & 0xff;
    const g = (color >> 8) & 0xff;
    const b = color & 0xff;
    for (let i = 0; i < this.buf.length; i += 3) {
      this.buf[i] = r;
      this.buf[i + 1] = g;
      this.buf[i + 2] = b;
    }
  }

  set(x, y, color) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 3;
    this.buf[i] = (color >> 16) & 0xff;
    this.buf[i + 1] = (color >> 8) & 0xff;
    this.buf[i + 2] = color & 0xff;
  }

  get(x, y) {
    const i = (y * this.w + x) * 3;
    return (this.buf[i] << 16) | (this.buf[i + 1] << 8) | this.buf[i + 2];
  }

  fillRect(x, y, w, h, color) {
    const x0 = Math.max(0, Math.floor(x));
    const y0 = Math.max(0, Math.floor(y));
    const x1 = Math.min(this.w, Math.ceil(x + w));
    const y1 = Math.min(this.h, Math.ceil(y + h));
    for (let yy = y0; yy < y1; yy++) {
      for (let xx = x0; xx < x1; xx++) this.set(xx, yy, color);
    }
  }

  // Outlined rect, line width lw.
  rect(x, y, w, h, color, lw = 1) {
    this.fillRect(x, y, w, lw, color);
    this.fillRect(x, y + h - lw, w, lw, color);
    this.fillRect(x, y, lw, h, color);
    this.fillRect(x + w - lw, y, lw, h, color);
  }

  hline(x0, x1, y, color, lw = 1) {
    for (let t = 0; t < lw; t++) {
      for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) this.set(x, y + t, color);
    }
  }

  vline(x, y0, y1, color, lw = 1) {
    for (let t = 0; t < lw; t++) {
      for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) this.set(x + t, y, color);
    }
  }

  // Bresenham line, thickness lw (square brush). Coordinates are rounded
  // first: float endpoints make the exact-equality stop condition miss
  // forever (that hung the tents scene's rain lines).
  line(x0, y0, x1, y1, color, lw = 1) {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;
    let x = x0;
    let y = y0;
    const half = Math.floor(lw / 2);
    let guard = dx + dy + 2;
    for (;;) {
      for (let a = -half; a < lw - half; a++) {
        for (let b = -half; b < lw - half; b++) this.set(x + a, y + b, color);
      }
      if (x === x1 && y === y1) break;
      if (--guard <= 0) break;
      const e2 = 2 * err;
      if (e2 > -dy) {
        err -= dy;
        x += sx;
      }
      if (e2 < dx) {
        err += dx;
        y += sy;
      }
    }
  }

  circle(cx, cy, r, color, filled = true) {
    if (filled) {
      for (let y = -r; y <= r; y++) {
        const half = Math.floor(Math.sqrt(r * r - y * y));
        this.hline(cx - half, cx + half, cy + y, color);
      }
    } else {
      let x = r;
      let y = 0;
      let err = 0;
      while (x >= y) {
        this.set(cx + x, cy + y, color);
        this.set(cx + y, cy + x, color);
        this.set(cx - y, cy + x, color);
        this.set(cx - x, cy + y, color);
        this.set(cx - x, cy - y, color);
        this.set(cx - y, cy - x, color);
        this.set(cx + y, cy - x, color);
        this.set(cx + x, cy - y, color);
        y += 1;
        err += 1 + 2 * y;
        if (2 * (err - x) + 1 > 0) {
          x -= 1;
          err += 1 - 2 * x;
        }
      }
    }
  }

  // Filled polygon (scanline). pts: [[x,y],...] in order.
  poly(pts, color) {
    if (pts.length < 3) return;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const [, y] of pts) {
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    for (let y = Math.ceil(minY); y <= Math.floor(maxY); y++) {
      const xs = [];
      for (let i = 0; i < pts.length; i++) {
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[(i + 1) % pts.length];
        if ((y0 <= y && y1 > y) || (y1 <= y && y0 > y)) {
          xs.push(x0 + ((y - y0) / (y1 - y0)) * (x1 - x0));
        }
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        this.hline(Math.ceil(xs[k]), Math.floor(xs[k + 1]), y, color);
      }
    }
  }

  polyLine(pts, color, lw = 1) {
    for (let i = 0; i + 1 < pts.length; i++) {
      this.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], color, lw);
    }
  }

  // Draw one glyph's columns at (x, y), top-left, scale s. Returns advance.
  drawGlyph(cols, x, y, scale, color, bold) {
    for (let c = 0; c < GLYPH_W; c++) {
      const byte = cols[c];
      for (let r = 0; r < GLYPH_H; r++) {
        if ((byte >> r) & 1) {
          this.fillRect(x + c * scale, y + r * scale, scale, scale, color);
          if (bold) this.fillRect(x + c * scale + 1, y + r * scale, scale, scale, color);
        }
      }
    }
    return (GLYPH_W + 1) * scale;
  }

  // Draw text, top-left at (x, y). opts: scale, color, bold, tracking (extra
  // px between chars, in scale units). Returns pixel width drawn.
  text(x, y, str, opts = {}) {
    const scale = opts.scale || 1;
    const color = opts.color !== undefined ? opts.color : 0x000000;
    const bold = !!opts.bold;
    const tracking = opts.tracking || 0;
    const glyphs = glyphsFor(str);
    let cx = x;
    for (const cols of glyphs) {
      if (cols === null) continue;
      this.drawGlyph(cols, cx, y, scale, color, bold);
      cx += (GLYPH_W + 1) * scale + tracking;
    }
    return cx - x - (glyphs.length ? scale + tracking : 0);
  }

  // Centered text. Returns drawn width.
  textCenter(cx, y, str, opts = {}) {
    const scale = opts.scale || 1;
    const w = textWidth(str, scale) + (opts.tracking || 0) * (String(str).length - 1);
    return this.text(Math.round(cx - w / 2), y, str, opts);
  }

  // Right-aligned text ending at x (exclusive).
  textRight(x, y, str, opts = {}) {
    const scale = opts.scale || 1;
    const w = textWidth(str, scale);
    return this.text(x - w, y, str, opts);
  }
}
