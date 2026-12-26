'use strict';
// The scene is a hidden colour field. Each sample lights one moving type character.
const {
  PI,
  sin,
  cos,
  min,
  max,
  abs,
  round,
  floor,
  sqrt,
  hypot
} = Math, T = PI * 2, duration = 90;
const clamp = x => max(0, min(1, x)),
  mix = (a, b, f) => a + (b - a) * f;

function e (t, a, b) {
  let f = clamp((t - a) / (b - a));
  return f * f * (3 - 2 * f)
}
const pulse = (t, a, b, d = .35) => e(t, a, a + d) * e(t, b, b - d);
const random = i => {
  const x = sin(i * 37.27 + 7.82) * 43758.54;
  return x - floor(x)
};
const world = document.querySelector('#world'),
  words = document.querySelector('#words'),
  out = world.getContext('2d', {
    alpha: false
  }),
  pen = words.getContext('2d');
const canvas = () => document.createElement('canvas'),
  source = canvas(),
  sample = canvas(),
  atlas = canvas(),
  mask = canvas();
const g = source.getContext('2d'),
  reader = sample.getContext('2d', {
    willReadFrequently: true
  }),
  m = mask.getContext('2d');
const night = '#020911',
  ink = '#030710',
  snow = '#ecffff',
  cream = '#fff0bb',
  gold = '#ffd352',
  red = '#ff383c',
  coral = '#ff7147',
  aqua = '#62faff',
  jade = '#27f599',
  blue = '#2686ff',
  pink = '#ff70ac';
let nextShot, W, H, L, B, X, Y, cols, rows, px, py, now, stream, offset, drift;

function path (points, fill, weight = 0, stroke = ink, close = true) {
  g.beginPath();
  for (let i = 0; i < points.length; i += 2) g.lineTo(points[i], points[i + 1]);
  if (close) g.closePath();
  if (fill) {
    g.fillStyle = fill;
    g.fill()
  }
  if (weight) {
    g.lineWidth = weight;
    g.strokeStyle = stroke;
    g.stroke()
  }
}
const poly = (c, ...p) => path(p, c),
  ln = (c, w, ...p) => path(p, null, w, c, false);

function box (c, x, y, w, h) {
  g.fillStyle = c;
  g.fillRect(x, y, w, h)
}

function oval (c, x, y, w, h = w) {
  g.beginPath();
  g.ellipse(x, y, abs(w), abs(h), 0, 0, T);
  g.fillStyle = c;
  g.fill()
}

function ring (c, x, y, r, w) {
  g.beginPath();
  g.arc(x, y, r, 0, T);
  g.lineWidth = w;
  g.strokeStyle = c;
  g.stroke()
}

function local (x, y, s = 1, a = 0, dir = 1) {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.scale(s * dir, s)
}
const end = () => g.restore();

function star (x, y, r, c, n = 5, k = .48, a = -PI / 2) {
  const p = [];
  for (let i = 0; i < n * 2; i++) {
    let b = a + i * PI / n,
      h = r * (i % 2 ? k : 1);
    p.push(x + h * cos(b), y + h * sin(b))
  }
  path(p, c)
}

function burst (x, y, f, r, c, n = 16) {
  if (f <= 0 || f >= 1) return;
  for (let i = 0; i < n; i++) {
    let a = i * 2.4,
      v = r * (.48 + random(i) * .56) * (1 - (1 - f) ** 2),
      u = x + v * cos(a),
      z = y + v * sin(a) + r * .43 * f * f;
    ln(i % 3 ? c : snow, 3 + 6 * (1 - f), u, z, u + (1 - f) * cos(a) * r * .19, z + (1 - f) * sin(a) * r * .19)
  }
}

function gradient (a, b, ...cs) {
  let bg = g.createLinearGradient(0, a, 0, b);
  cs.forEach((c, i) => bg.addColorStop(i / (cs.length - 1), c));
  return bg
}
const letters = '.,:;|/\\!+-*<>{}[]()01xo=J73X$#%@MW8&';

function resize () {
  let ratio = innerWidth / innerHeight;
  H = max(640, 437 / ratio);
  W = H * ratio;
  L = (640 - H) / 2;
  B = 640 - L;
  source.width = round(W);
  source.height = round(H);
  const d = min(2.5, devicePixelRatio || 1);
  world.width = words.width = round(innerWidth * d);
  world.height = words.height = round(innerHeight * d);
  X = world.width / W;
  Y = world.height / H;
  cols = max(119, min(328, round(innerWidth / (innerWidth < 600 ? 3.16 : 4.7))));
  rows = max(66, round(cols / ratio / 1.53));
  if (rows === 66) cols = round(66 * ratio * 1.53);
  sample.width = cols;
  sample.height = rows;
  px = max(8, round(world.width / cols));
  py = round(px * 1.53);
  mask.width = cols * px;
  mask.height = rows * py;
  atlas.width = px * letters.length;
  atlas.height = py;
  const glyph = atlas.getContext('2d');
  glyph.font = 'bold ' + round(px * 1.67) + 'px Menlo,Consolas,monospace';
  glyph.textAlign = 'center';
  glyph.textBaseline = 'middle';
  glyph.fillStyle = 'white';
  for (let i = 0; i < letters.length; i++) glyph.fillText(letters[i], px * (i + .5), py * .53, px * .97);
  stream = Uint16Array.from({
    length: 4096
  }, (_, i) => random(i) * 65535);
  offset = Array.from({
    length: cols
  }, (_, i) => random(i * 34) * 2.1);
  drift = Array.from({
    length: cols
  }, (_, i) => 6 + random(i) * 13)
}

function terminal (t, cut) {
  reader.drawImage(source, 0, 0, cols, rows);
  const data = reader.getImageData(0, 0, cols, rows).data;
  m.clearRect(0, 0, mask.width, mask.height);
  for (let x = 0; x < cols; x++) {
    const scroll = floor(t * drift[x]);
    for (let y = 0; y < rows; y++) {
      let i = (y * cols + x) * 4,
        v = max(data[i], data[i + 1], data[i + 2]);
      if (v < 24) continue;
      const q = stream[(x * 73 + y + scroll) & 4095];
      let id = v < 54 ? q % 5 : v < 95 ? 3 + q % 15 : v < 168 ? 8 + q % 20 : 18 + q % (letters.length - 18);
      if (v >= 200 && q % 5 === 1) id = 19 + q % 2;
      m.drawImage(atlas, id * px, 0, px, py, x * px, y * py, px, py)
    }
  }
  m.globalCompositeOperation = 'source-in';
  m.imageSmoothingEnabled = false;
  m.drawImage(sample, 0, 0, mask.width, mask.height);
  m.globalCompositeOperation = 'source-over';
  out.fillStyle = night;
  out.fillRect(0, 0, world.width, world.height);
  const transition = 1 - e(cut, .02, .43);
  out.globalAlpha = .205 * (1 - transition);
  out.imageSmoothingEnabled = true;
  out.drawImage(sample, 0, 0, world.width, world.height);
  out.globalAlpha = 1;
  if (!transition) out.drawImage(mask, 0, 0, world.width, world.height);
  else {
    // Type rolls off one reel and the next shot feeds in from below.
    for (let x = 0; x < cols; x++) {
      const k = clamp(transition * (1 + offset[x] * .3));
      const left = round(x * world.width / cols),
        width = round((x + 1) * world.width / cols) - left;
      const shift = round(k * world.height);
      const shiftY = nextShot ? -shift : shift;
      out.drawImage(mask, x * px, 0, px, mask.height, left, shiftY, width, world.height);
    }
  }
}

function snowfall (t) {
  for (let i = 0; i < W * .22; i++) {
    const x = (random(i + 17) - .5) * W + sin(i + t) * 18,
      y = L + (random(300 + i) * H + t * (11 + 24 * random(i + 40))) % H;
    if (i % 11 === 1) star(x, y, 8 + 3 * sin(i + t), snow, 4, .32);
    else oval(i % 2 ? '#84b0cc' : snow, x, y, 1.8 + random(i + 992) * 2)
  }
}

function garland (t) {
  const y = L + 23;
  for (let i = -1; i < ceilCount() + 1; i++) {
    const u = i * 240 - W / 2;
    for (let j = 0; j < 20; j++) {
      let x = u + j * 12,
        h = y + sin(j * PI / 20) * 32;
      ln('#18624d', 6, x, h, x + 12, y + sin((j + 1) * PI / 20) * 32);
      if (j % 2 === 0) {
        ln('#208b65', 4, x, h, x, h + 10);
        oval(sin(t * 4 + j + i) > -.8 ? [gold, red, jade, cream, red][j / 2 % 5] : '#70522c', x, h + 13, 5.6, 8)
      }
    }
  }
}

function ceilCount () {
  return Math.ceil(W / 240)
}

function fir (x, y, h, t, lit = true) {
  local(x, y, h / 320);
  box('#77442c', -12, -36, 24, 46);
  for (let i = 4; i >= 0; i--) {
    const w = 38 + i * 20,
      b = -220 + i * 51;
    poly(lit ? '#03724b' : '#103d42', 0, b - 88 - i * 9, w, b, 0, b + 20, -w, b);
    poly(lit ? '#11bd66' : '#17505a', -w, b, 0, b - 88 - i * 9, 0, b + 10);
    ln(lit ? '#7dffba' : '#38797d', 6, -w, b, -w * .53, b + 9, 0, b + 14, w * .49, b + 9, w, b);
    if (lit) {
      for (let j = -4; j <= 4; j++) {
        const u = j * w * .184,
          v = b - 27 + sin(j * .75 + i) * 11;
        ln('#ffc844', 4, u, v, u + w * .185, v + 7 * cos(j * .75 + i));
        oval(sin(i + j + t * 4) > .4 ? snow : [red, gold, aqua, red][(i + j + 4) % 4], u, v, 6.6);
      }
      for (let j = -1; j < 2; j++) oval([red, gold, red][j + 1], j * w * .56, b - 6, 9)
    }
  }
  if (lit) {
    star(0, -307, 37 + 3 * sin(t * 4), gold);
    star(0, -307, 21, cream)
  }
  end()
}

function glade (t) {
  g.save();
  g.globalAlpha = .42;
  for (let side of [-1, 1])
    for (let i = 0; i < W / 440 + 1; i++) {
      const x = side * (200 + i * 177);
      fir(x, 510, 202 + 100 * random(i), t, false);
      fir(x + side * 87, 499, 291, t, false);
      if (i % 2 === 0) {
        box('#472037', x + side * 88 - 44, 401, 88, 102);
        poly(snow, x + side * 88 - 63, 404, x + side * 88, 341, x + side * 88 + 63, 404);
        box(gold, x + side * 88 - 15, 429, 30, 39)
      }
    }
  g.restore();
  for (let x = -W / 2; x < W / 2; x += 6) box('#061a28', x, 508 + 9 * sin(x * .02), 6, H);
  ln('#326989', 5, -W / 2, 519, -105, 512, 90, 528, W / 2, 508);
  for (let i = 0; i < 90; i++) box('#144655', (random(i) - .5) * W, 524 + random(i + 24) * (B - 524), 15, 3)
}

function present (x, y, s, c = red) {
  local(x, y, s);
  box(c, -34, -47, 68, 47);
  box(gold, -6, -47, 12, 47);
  box(gold, -36, -41, 72, 6);
  for (let d of [-1, 1]) ring(gold, d * 10, -53, 10, 5);
  end()
}

function shade () {
  box(gradient(196, 493, '#02091100', '#02091138', '#020911b8', '#020911dc'), -W / 2, 196, W, 348)
}
