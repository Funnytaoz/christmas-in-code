'use strict';
// Paint the valley in low resolution. The typography gets its own full-resolution layer.
const world = document.querySelector('#world'),
  words = document.querySelector('#words');
const ctx = world.getContext('2d', {
    alpha: false
  }),
  pen = words.getContext('2d');
const {
  sin,
  cos,
  PI,
  round,
  floor,
  abs,
  min,
  max,
  pow,
  sqrt
} = Math;
let g = ctx,
  W, H = 360,
  C, scale, treeScale, base, starY, portrait, back, front, pineLayer;
let seed = 10;

function rand () {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296
}
const range = (a, b) => a + (b - a) * rand(),
  pick = a => a[floor(rand() * a.length)];
const clamp = x => max(0, min(1, x)),
  smooth = x => clamp(x) ** 2 * (3 - 2 * clamp(x));
const ease = (t, a, b) => smooth((t - a) / (b - a)),
  pulse = (t, a, b, d = .6) => ease(t, a, a + d) * ease(t, b, b - d);
const ink = '#0b1638',
  ice = '#dff7ff',
  sun = '#fff5b0',
  amber = '#ffad46',
  red = '#f43650';

function box (x, y, w, h, color) {
  g.fillStyle = color;
  g.fillRect(round(x), round(y), round(w), round(h))
}

function dot (x, y, c) {
  box(x, y, 1, 1, c)
}

function line (x, y, x2, y2, c, n = 1) {
  const len = max(1, abs(x - x2), abs(y - y2));
  for (let k = 0; k <= len; k++) box(x + (x2 - x) * k / len, y + (y2 - y) * k / len, n, n, c)
}

function disk (x, y, r, c) {
  for (let i = -floor(r); i <= r; i++) {
    const w = floor(sqrt(r * r - i * i));
    box(x - w, y + i, 2 * w + 1, 1, c)
  }
}

function glow (x, y, r, color, a = 1) {
  const grad = g.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, color);
  grad.addColorStop(1, color + '00');
  g.save();
  g.globalAlpha *= a;
  g.globalCompositeOperation = 'lighter';
  g.fillStyle = grad;
  g.fillRect(x - r, y - r, 2 * r, 2 * r);
  g.restore()
}

function sparkle (x, y, r, c) {
  box(x - r, y, 2 * r + 1, 1, c);
  box(x, y - r, 1, 2 * r + 1, c);
  if (r > 2) box(x - 1, y - 1, 3, 3, c)
}

function layer (draw) {
  const a = document.createElement('canvas');
  a.width = W;
  a.height = H;
  g = a.getContext('2d');
  draw();
  g = ctx;
  return a
}

function gradient (y, end, colors) {
  const bg = g.createLinearGradient(0, y, 0, end);
  colors.forEach((v, i) => bg.addColorStop(i / (colors.length - 1), v));
  box(0, y, W, end - y, bg)
}
const chimneys = [],
  lights = [],
  stars = [],
  bulbs = [],
  flakes = [];

function sky () {
  gradient(0, 272, ['#060d29', '#0c1b48', '#183572', '#3959a7', '#a18dd1', '#ffc2a6']);
  // Broken banks of mauve clouds and small streaks of sunset.
  for (let i = 0; i < W * .16; i++) {
    let x = range(-40, W),
      y = range(140, 224),
      r = range(6, 23);
    g.globalAlpha = range(.08, .27);
    for (let j = 0; j < 7; j++) {
      let l = range(3, r),
        off = range(-r, r);
      for (let k = 0; k < l * .43; k++) box(x + off - l + k, y - k, 2 * l - 2 * k, 1, '#e3bdea')
    }
    g.globalAlpha = .35;
    box(x - r, y + 2, r * 2.5, 1, '#ffcee0')
  }
  g.globalAlpha = 1;
  for (let i = 0; i < W * .66; i++) {
    let x = rand() * W,
      y = rand() * 189;
    if (abs(x - C) < min(115, W * .4) && y < 144 && rand() < .72) continue;
    stars.push([x, y, range(1, 3), rand() * 6, rand() < .125 ? 1 : 0])
  }
  for (let i = 0; i < W * .65; i++) flakes.push([rand(), rand(), rand(), rand() * 7]);
}

function mountains () {
  for (let n = 0; n < 3; n++) {
    let y = 200 + n * 14;
    for (let x = 0; x < W; x++) {
      y += range(-1.3, 1.3);
      y += (204 + n * 15 - y) * .04;
      const a = y + sin(x * .037 + n * 6) * 10 + cos(.071 * x) * 4 - abs(x - C) / W * 38;
      box(x, a, 1, 270 - a, ['#887eba', '#5263a3', '#334e8a'][n]);
      if (!n) box(x, a, 1, 2 + sin(x * .2) * 2, '#d3b5da')
    }
  }
}
const pineColors = [
  ['#304681', '#425b99', '#6978b2', '#8a97ce'],
  ['#162f62', '#204779', '#5370a8', '#879dd4'],
  ['#0c2145', '#11375a', '#5679af', '#c6e7ff'],
  ['#07152f', '#0a2542', '#305086', '#93b3eb']
];

function pine (x, b, h, n) {
  const [shade, leaf, blue, white] = pineColors[n];
  box(x - 1, b - h + 4, 3, h - 4, shade);
  for (let j = 4; j >= 0; j--) {
    let y = b - h + j * h * .145,
      w = h * (.085 + j * .033),
      l = h * (.27 + j * .021);
    for (let i = -floor(w); i <= w; i++) {
      let v = abs(i) / w,
        d = round(v * l * .78 + sin(i * .7) * 1.3 + rand() * 1.7);
      let k = max(1, l * (1 - v * .85));
      box(x + i, y + d, 1, k + rand() * 3, shade);
      box(x + i, y + d, 1, k * .71, i < 0 ? leaf : shade);
      if (n > 0 && rand() > .09) {
        box(x + i, y + d, 1, k * .39 + 1, blue);
        box(x + i, y + d, 1, k * .2 + 1, white)
      }
    }
  }
}

function windowLight (x, y, w, h) {
  box(x - 2, y - 2, w + 4, h + 4, '#361e39');
  box(x - 1, y - 1, w + 2, h + 2, '#a45239');
  box(x, y, w, h, '#ff9438');
  box(x + 1, y + 2, w - 2, h - 2, '#ffda67');
  box(x + 1, y + 3, w - 2, h * .33, sun);
  box(x + floor(w / 2), y, 1, h, '#793439');
  box(x, y + floor(h * .49), w, 1, '#793439');
  box(x - 2, y + h + 1, w + 4, 2, ice);
  glow(x + w / 2, y + h / 2, w * 1.6, '#ff8227', .38);
  lights.push([x + w / 2, y + h / 2, w])
}

function house (x, b, r, style = 0) {
  r = round(r);
  x = round(x);
  b = round(b);
  let y = b - r,
    top = y - r * .84;
  const wall = ['#a94343', '#cc7444', '#645083', '#96405a'][style],
    side = ['#692444', '#903c37', '#343a6b', '#5b294a'][style];
  box(x - r, y, 2 * r, r, wall);
  box(x + r, y, r, r, side);
  for (let i = 2; i < r; i += 4) box(x - r, y + i, 3 * r, 1, '#451d3a55');
  for (let i of [-r, r - 2, 2 * r - 2]) box(x + i, y, 3, r, '#52213d');
  box(x + r, top, round(r * .3), r, '#7c3d4c');
  box(x + r - 1, top - 3, r * .3 + 2, 4, ice);
  chimneys.push([x + r * 1.15, top - 5, r]);
  for (let i = 0; i < r; i++) {
    let w = round(i * 1.32);
    box(x - w, top + i, 2 * w, 1, wall);
    box(x + w, top + i, r + 1, 1, '#5274b1');
    box(x + w, top + i, r + 1, 1, i < r * .8 ? '#acd6f4' : '#80a2e3')
  }
  box(x + r * 1.21, y, r + 3, 4, '#2d2248');
  box(x + r * 1.21, y - 2, r + 3, 3, ice);
  for (let i = -r * 1.28; i <= r * 1.28; i++) {
    let v = top + abs(i) * .76;
    box(x + i, v - 2, 1, 7, '#491e39');
    box(x + i, v - 4, 1, 6, '#90b0e0');
    box(x + i, v - 4, 1, rand() * 3 + 2, ice);
    if (rand() < .15) box(x + i, v + 2, 1, rand() * 5, '#c7e4ff');
  }
  if (r > 14) {
    windowLight(x - r * .16, top + r * .28, round(r * .32), round(r * .37));
    box(x - r * .17, b - r * .61, r * .34, r * .61, '#441f3c');
    dot(x + r * .1, b - r * .26, amber);
    for (let k of [-.61, .61, 1.52]) windowLight(round(x + r * k - r * .15), round(b - r * .64), round(r * .3), round(r * .4));
    for (let i = -r; i < r; i += 4) {
      let v = y + 5 + 3 * cos(i / r * PI);
      disk(x + i, v, 1, pick([red, amber, sun, '#60ffd4']));
      glow(x + i, v, 4, '#ff9431', .32)
    }
  } else {
    for (let k = -1; k <= 1; k++) windowLight(x + k * r * .84, round(b - r * .7), 3, 5)
  }
}

function village () {
  mountains();
  for (let i = -16; i < W + 12; i += range(2, 7)) pine(i, range(234, 250), range(15, 48), 0);
  for (let i = -10; i < W; i += range(26, 41)) house(i, range(235, 249), range(8, 14), floor(rand() * 4));
  for (let i = 0; i < W; i += range(3, 10)) pine(i, range(253, 265), range(26, 66), 1);
  gradient(245, 332, ['#7c8fcd', '#b2bbed', '#799ddd']);
  // Leave a clearing for the tree.
  for (let side of [-1, 1]) {
    const off = portrait ? min(W * .385, 86) : min(148, W * .31);
    for (let i = off + 50; i < W / 2 + 74; i += range(65, 100)) house(C + side * i, range(255, 268), range(20, 36), floor(rand() * 4));
    for (let i = off * .79; i < W / 2 + 45; i += range(17, 35)) pine(C + side * i, range(266, 280), range(45, 99), 2);
    let r = portrait ? max(15, min(24, W * .08)) : min(33, W * .075);
    house(C + side * off - r * .3, 275, r, side < 0 ? 0 : 1);
    pine(C + side * (off + r * 1.91), 282, portrait ? 78 : 121, 2)
  }
  for (let x = 0; x < W; x++) {
    let y = 274 + sin(x * .027) * 4 + cos(x * .051) * 1.5;
    box(x, y, 1, 82, '#a8c9f5');
    box(x, y, 1, 3, '#ecf9ff')
  }
  for (let k = 0; k < W * .5; k++) box(rand() * W, range(281, 305), rand() * 12, 1, pick(['#91b5ee', '#cbe9ff']));
  for (let side of [-1, 1]) {
    for (let i = portrait ? 70 : 108; i < W / 2 + 28; i += 20) {
      const x = C + i * side,
        y = 288 + sin(x * .033) * 3;
      for (let dy of [-13, -6]) {
        line(x, y + dy, x + 20 * side, y + dy + sin((x + 20 * side) * .033) * 3 - sin(x * .033) * 3, '#342b51', 3);
        line(x, y + dy - 1, x + 20 * side, y + dy - 1 + sin((x + 20 * side) * .033) * 3 - sin(x * .033) * 3, ice, 2)
      }
      box(x - 2, y - 17, 5, 19, '#412c46');
      box(x - 3, y - 18, 7, 3, ice)
    }
  }
  for (let x = 0; x < W; x++) {
    let y = 292 + sin(x * .025) * 3;
    box(x, y, 1, 67, '#86abe8');
    box(x, y, 1, 3, '#dbedff')
  }
  gradient(296, 360, ['#bcdcff', '#91b6f1', '#6585c6']);
  for (let i = 0; i < W * .9; i++) box(rand() * W, range(298, 360), range(1, 12), 1, pick(['#ecfaff55', '#576ec644']));
}

function sprite (rows, pal, x, y, s = 1) {
  rows.forEach((row, j) => [...row].forEach((ch, i) => {
    if (pal[ch]) box(x + i * s, y + j * s, s, s, pal[ch])
  }))
}
const heart = ['.rr.rr.', 'rrrrrrr', 'rprrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'];

function present (x, y, w, h, c, light, ribbon) {
  box(x, y, w, h, ink);
  box(x + 1, y + 1, w - 2, h - 2, c);
  box(x + 1, y + 2, w * .65, h - 4, light);
  box(x - 1, y, w + 2, 4, c);
  box(x, y, w, 2, light);
  box(x + w * .38, y, w * .18, h - 1, ribbon);
  for (let d of [-1, 1]) {
    disk(x + w * .47 + d * 3, y - 2, 2, ribbon);
    dot(x + w * .47 + d * 3, y - 2, c)
  }
}

function lamp (x, y) {
  box(x - 2, y - 50, 4, 50, ink);
  box(x - 4, y - 8, 8, 8, ink);
  box(x - 6, y - 2, 12, 3, ink);
  box(x - 6, y - 58, 12, 15, ink);
  box(x - 4, y - 57, 8, 12, amber);
  box(x - 3, y - 55, 6, 9, sun);
  box(x, y - 58, 1, 14, '#713538');
  for (let i = 0; i < 7; i++) box(x - i - 1, y - 65 + i, 2 * i + 3, 1, i < 5 ? ice : ink);
  disk(x, y - 66, 1, ink);
  glow(x, y - 50, 27, '#ff9126', .59);
  glow(x, y, 21, '#ffad52', .24);
  box(x - 3, y - 40, 6, 6, '#125441');
  box(x - 6, y - 39, 12, 4, red);
  box(x - 2, y - 39, 4, 3, amber)
}

function foreground () {
  for (let side of [-1, 1]) {
    if (W > 290) lamp(C + side * min(W * .355, 184), 302);
    for (let i = 0; i < 2; i++) {
      let x = i ? W - 2 : 0;
      if (side > 0) break;
      pine(x, 318, portrait ? 82 : min(202, W * .31), 3);
      if (W > 435) pine(x + (i ? -1 : 1) * 27, 332, 107, 3)
    }
  }
  for (let x = 0; x < W; x++) {
    let y = 359 - 44 * (abs(x - C) / C) ** 2 + sin(x * .06) * 2;
    box(x, y, 1, 368 - y, '#4567a4');
    box(x, y, 1, 2, '#b3d3fc')
  }
  for (let s of [-1, 1]) {
    const dist = portrait ? min(61, W * .36) : 106;
    if (W > 268) {
      for (let j = 0; j < 20; j++) {
        const x = C + s * dist + range(-10, 10),
          y = range(307, 315);
        box(x, y, range(1, 8), 1, '#789bdf')
      }
    }
  }
}

function tree () {
  // Overlapping painted tiers with irregular, snow-laden branch tips.
  box(-9, 128, 18, 24, '#452036');
  box(-6, 130, 5, 21, '#8e4632');
  for (let j = 5; j >= 0; j--) {
    let y = 7 + j * 17,
      r = 14 + j * 10,
      h = 28 + j * 4;
    for (let i = -r; i <= r; i++) {
      let u = abs(i) / r,
        d = round(2.4 * sin(i * .36 + j) + 1.4 * cos(.67 * i) + rand() * 2);
      let b = y + h + u * 5 + d;
      let a = y + h * pow(u, 1.48) + d * .4;
      box(i, a, 1, b - a + 5, '#071c32');
      box(i, a, 1, b - a + 2, '#06303f');
      box(i, a, 1, b - a - 2, i < 0 ? '#006054' : '#08464d');
      box(i, a, 1, (b - a) * .53, i < 0 ? '#0c8465' : '#106557');
      for (let k = a + 2; k < b - 2; k += range(2, 7)) {
        box(i, k, 1, range(1, 4), pick(['#0b7464', '#16946a', '#073c44', '#169770', '#045347']))
      }
      if (sin(i * .26 + j) > .12 || u > .65) {
        box(i, b - 6, 1, 3 + rand() * 2, '#68bdc8');
        box(i, b - 6, 1, 1 + rand() * 2, '#d3ffed')
      }
    }
  }
  for (let j = 0; j < 6; j++) {
    const y = 20 + j * 20,
      r = 8 + j * 9.5;
    for (let i = -r; i <= r; i++) {
      const k = y + 8 * (1 - (i / r) ** 2) + sin(i * .088 + j * 2) * 4;
      box(i, k, 1, 2, '#b06624');
      dot(i, k, '#ffda6d');
      if ((i + r) % 5 === 0) bulbs.push([i, k, rand() * 6, pick(['#ff9441', '#ffe55a', '#ffc152'])])
    }
  }
  for (let j = 0; j < 6; j++) {
    let r = 10 + j * 9,
      y = 32 + j * 20;
    for (let i = 0; i <= j + 1; i++) {
      let x = round((i / (j + 1) * 2 - 1) * r + range(-3, 3));
      let k = round(y + range(-3, 5) - 3 * (x / r) ** 2);
      const p = pick([
        ['#ac1138', '#ff3345'],
        ['#961337', '#ff4746'],
        ['#ac5619', '#ffb524'],
        ['#285884', '#45d6ff'],
        ['#a62b60', '#ff73a2']
      ]);
      disk(x, k, 4, '#102b38');
      box(x - 1, k - 5, 3, 2, amber);
      disk(x, k, 3, p[0]);
      disk(x - 1, k - 1, 2, p[1]);
      dot(x - 2, k - 2, '#fffada');
    }
  }
  for (let i = 0; i < 68; i++) {
    const y = range(26, 141),
      x = range(-.405, .405) * y;
    bulbs.push([x, y, rand() * 6, pick(['#66ffcf', '#ff4477', '#ff6453', '#ffb33a', '#ffe276'])])
  }
  for (let [x, y] of [
      [-21, 57],
      [12, 38],
      [27, 93],
      [-7, 111],
      [-40, 123]
    ]) {
    sprite(['aa.....aa', 'arb...bra', 'arrrbrrra', 'arrbybrra', 'aa.arr.aa', '..ar.ra..', '.ar...ra.'], {
      a: '#b51032',
      b: '#d5162d',
      r: red,
      y: amber
    }, x - 4, y - 4)
  }
  present(-60, 139, 23, 17, '#a91b3a', red, amber);
  present(-45, 134, 18, 23, '#b85825', '#ffb23a', red);
  present(-33, 145, 22, 14, '#1c5786', '#20bbae', sun);
  present(14, 137, 19, 19, '#ae1840', red, sun);
  present(32, 131, 18, 23, '#873562', '#c361b3', '#ffc264');
  present(40, 143, 23, 15, '#af5026', amber, red);
  present(4, 148, 15, 12, '#037981', '#27bca7', '#ff5455');
}

function lightTree (t) {
  const s = treeScale,
    x = C,
    y = starY;
  glow(x, y + 88 * s, 106 * s, '#58eeff', .10);
  g.save();
  g.translate(x, base);
  g.scale(s, .12 * s);
  disk(0, 0, 76, '#668bca');
  g.restore();
  g.imageSmoothingEnabled = false;
  g.drawImage(pineLayer, round(x - 82 * s), y, round(164 * s), round(165 * s));
  for (let [i, j, p, c] of bulbs) {
    let a = .5 + .5 * cos(p + t * 3.1),
      u = x + i * s,
      v = y + j * s;
    glow(u, v, (3.8 + a * 2.6) * s, c, .19 + a * .36);
    box(u, v, 1 + floor(a * 1.35), 1 + floor(a * 1.35), a > .55 ? '#fff9c1' : c);
    if (a > .984) sparkle(u, v, 2, sun)
  }
  const q = 1 + .09 * sin(t * 3);
  glow(x, y, 39 * s * q, '#ffa423', .62);
  glow(x, y, 17 * s, '#ffd53d', .87);
  for (let [r, c] of [
      [14, '#f08923'],
      [12, '#ffcd32'],
      [8, '#fff58a'],
      [5, '#fffde5']
    ]) {
    g.fillStyle = c;
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      let a = i * PI / 5 - PI / 2,
        k = r * s * (i % 2 ? .46 : 1);
      g.lineTo(round(x + cos(a) * k), round(y + sin(a) * k))
    }
    g.fill()
  }
  sparkle(x, y, 3, '#ffffe4')
}

function twinkle (t) {
  for (let [x, y, v, p, r] of stars) {
    const k = sin(t * v + p);
    g.globalAlpha = .6 + k * .38;
    if (r) {
      sparkle(x, y, k > .85 ? 2 : 1, p > 3 ? sun : ice);
      if (k > .5) glow(x, y, 5, '#9ccfff', .35)
    } else dot(x, y, '#e1f4ff')
  }
  g.globalAlpha = 1;
  const mx = portrait ? W * .14 : W * .115,
    my = W < 530 ? 31 : 55;
  glow(mx, my, 41, '#feac55', .18);
  const r = portrait ? 10 : 15;
  for (let i = -r; i <= r; i++)
    for (let j = -r; j <= r; j++) {
      if (i * i + j * j <= r * r && (i - r * .47) ** 2 + (j + r * .34) ** 2 > r * r * .84)
        dot(mx + i, my + j, i * i + j * j > (r - 1) ** 2 ? '#ffbf63' : '#fff2ad')
    }
  sparkle(mx + r * .62, my - r * .31, 2, sun);
  for (let j = 0; j < 3; j++) {
    const a = (t + j * 4.77) % 13;
    if (a > 1.3) continue;
    const x = (j === 0 ? .81 : j === 1 ? .4 : .98) * W - 96 * a,
      y = 11 + 54 * a;
    for (let i = 0; i < 26; i++) {
      g.globalAlpha = pulse(a, 0, 1.3, .32) * (1 - i / 26);
      dot(x + i, y - i * .56, ice)
    }
    g.globalAlpha = 1
  }
}

function smoke (t) {
  for (let [x, y, r] of chimneys) {
    for (let j = 0; j < 8; j++) {
      let k = (j / 8 + t * .16) % 1;
      g.globalAlpha = (1 - k) * .28;
      disk(x + 11 * k + sin(k * 7 + t) * 2, y - k * 31, 1 + r * .032 + k * 3, '#fff4fa')
    }
  }
  g.globalAlpha = 1;
  for (let [x, y, r] of lights) glow(x, y, r * 1.6, '#ff904a', .18 + .1 * sin(t * 3 + x))
}

function snowfall (t, near) {
  for (let [u, v, z, p] of flakes) {
    if ((z > .79) !== near) continue;
    const x = (u * W + sin(p + t * PI / 4) * 6 + sin(t * PI / 10 + p) * 13 + W) % W,
      y = (v * 366 + t * (z > .87 ? 27.45 : z > .43 ? 18.3 : 9.15)) % 366 - 3;
    g.globalAlpha = (.24 + z * .66) * (y < starY && abs(x - C) < min(132, W * .41) ? .4 : 1);
    if (z > .976) sparkle(x, y, 1, ice);
    else box(x, y, z > .84 ? 2 : 1, z > .84 ? 2 : 1, ice)
  }
  g.globalAlpha = 1
}

function resize () {
  W = round(innerWidth * H / innerHeight);
  C = round(W / 2);
  portrait = W < 350;
  world.width = W;
  world.height = H;
  const dpr = min(2, devicePixelRatio || 1);
  words.width = round(innerWidth * dpr);
  words.height = round(innerHeight * dpr);
  scale = words.height / H;
  treeScale = min(1, W / 186);
  base = 298;
  starY = round(base - 153 * treeScale);
  for (let list of [stars, chimneys, lights, bulbs, flakes]) list.length = 0;
  seed = 25;
  back = layer(sky);
  const scenery = layer(village);
  front = layer(foreground);
  pineLayer = document.createElement('canvas');
  pineLayer.width = 164;
  pineLayer.height = 165;
  g = pineLayer.getContext('2d');
  g.translate(82, 0);
  tree();
  g = ctx;
  resize.land = scenery
}
