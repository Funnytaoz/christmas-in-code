'use strict';
// Two different pixel portraits, animated with the same small set of poses.
const uniforms = {
  k: '#0b1025',
  h: '#151a31',
  b: '#232a45',
  l: '#37405c',
  o: '#a05040',
  s: '#db895d',
  a: '#f4b47e',
  p: '#ffcf98',
  w: '#ffead2',
  e: '#2c1923',
  m: '#923e3b',
  t: '#ef9068'
};
const portraits = [
  [
    '........kkkkkk........',
    '......kkhhbbbbkk......',
    '....kkhhbbbbbbhhkk....',
    '...khhbbbllbhhbbbhk...',
    '..khbbbbbbhhbbblbbhk..',
    '..khbbbhhhhhhbbblbhk..',
    '.khbbhhhhaashhbbbbhhk.',
    '.khbhhhapppaaashhbhhk.',
    '.khhhssapppppaasshhhk.',
    '.khhsappppppppppaahhk.',
    '.khsaapppppppppppashk.',
    '.khsahhhhaapahhhhashk.',
    '.khsaasaaaappaaaasahk.',
    '.ossaeekeaappaeekeaaso.',
    'osasaawkaappaaakwaasao',
    'osasaappaaapaapppaasao',
    '.osaaapppaasppppaaaso.',
    '..osaappaaaasappaaaso.',
    '...osaapppppppppaaao..',
    '...ksaaapmmmmppaaask..',
    '....ksaaapppppaaask...',
    '.....ksaaapppaaask....',
    '......kosaaaaaook.....',
    '........koooook.......'
  ],
  [
    '.......kkkkkkk........',
    '.....kkbhhbbbbkk......',
    '...kkbbblbbbhhbhkk....',
    '..khbbbllbbhbbbbbhk...',
    '..kbbblbbbhbbblbbbhk..',
    '.khbbbbbbbhbbblbbbhk..',
    '.khbbbhbhhbbhbbbbbhhk.',
    'khbbbhbhahhbshbbhbbhk.',
    'khbbhhahashhasbhhhbhk.',
    'khbhhappppahappahhhhk.',
    'khhhaappappappppaahhk.',
    '.khsaasssaaaaasssashk.',
    '.khsaahhhaaaaahhhashk.',
    '.oshaaaaaaaaaaaaaashko',
    'osashaeeeaappaeeeahaso',
    'osasaawkaappaaakwaasao',
    '.osaaappppaappppaaaso.',
    '..osaattpapasappataas.',
    '...saaaaappppppaasaa..',
    '...osaaaammmmmaaaaso..',
    '....osaaaapppaaaaso...',
    '.....osaaaaaaaaaso....',
    '......oossaaassoo.....',
    '........koooook.......'
  ]
];

function label (text, x, y, size, color, weight = 700, align = 'center') {
  pen.save();
  pen.fillStyle = color;
  pen.textAlign = align;
  pen.textBaseline = 'middle';
  pen.font = weight + ' ' + size * scale + 'px "SF Mono",Menlo,Consolas,"PingFang SC","Microsoft YaHei",monospace';
  pen.fillText(text, x / W * words.width, y * scale);
  pen.restore()
}

function shadow (x, y, r, c) {
  g.save();
  g.translate(round(x), round(y));
  g.scale(1, .21);
  disk(0, 0, r, c);
  g.restore()
}

function friend (id, x, y, t, {
  zoom = 2,
  walk = false,
  wave = false,
  pack = false,
  bust = false
} = {}) {
  const step = walk ? floor(t * 5) % 2 : 0,
    bob = step + round(.6 * sin(t * 2.7 + id));
  const blue = id ? '#10378c' : '#1758cf',
    dark = '#122448',
    white = '#eaf4ff',
    shade = '#9bbae8';
  g.save();
  g.translate(round(x), round(y));
  g.scale(zoom, zoom);
  if (!bust) {
    for (let d of [-1, 1]) {
      const h = walk && (step ? d === 1 : d === -1) ? 2 : 0;
      box(d * 4 - 4, -13 - h, 8, 13, dark);
      box(d * 4 - 3, -13 - h, 6, 11, blue);
      box(d * 7, -12 - h, 1, 10, shade);
      box(d * 5 - 4, -3 - h, 9, 3, ink);
      box(d * 5 - 3, -3 - h, 7, 2, white)
    }
  }
  g.translate(0, bob);
  if (pack) {
    box(-15, -29, 30, 17, dark);
    box(-14, -28, 28, 14, '#923820')
  }
  for (let d of [-1, 1]) {
    const raised = wave && (id ? d === 1 : d === -1);
    let u = d * (raised ? 14 : 10),
      v = raised ? -31 + round(sin(t * 8) * 2) : -12 - (walk ? step * 2 : 0);
    line(d * 8 - 3, -28, u - 3, v - 4, dark, 7);
    line(d * 8 - 2, -27, u - 2, v - 4, white, 5);
    line(d * 9, -26, u + d, v - 3, blue, 2);
    disk(u, v, 3, dark);
    disk(u, v, 2, uniforms.a);
    if (raised) box(u - 1, v - 3, 3, 2, uniforms.p)
  }
  box(-9, -28, 18, 18, dark);
  box(-8, -28, 16, 16, white);
  box(-8, -15, 16, 4, blue);
  box(-8, -14, 16, 1, shade);
  box(-6, -30, 12, 4, blue);
  box(-4, -31, 8, 6, uniforms.s);
  for (let i = 0; i < 6; i++) box(i - 6, -26 + i, 12 - 2 * i, 1, id ? dark : '#b4b8cb');
  for (let d of [-1, 1]) {
    line(d * 5, -28, 0, -21, blue, 2);
    if (pack) box(d * 7 - 1, -27, 2, 14, '#a84323')
  }
  box(0, -21, 1, 9, shade);
  box(4, -22, 3, 3, blue);
  dot(5, -21, white);
  const blink = (t + id * 1.65) % 4.4 < .16;
  const rows = portraits[id].map((r, i) => {
    if (blink && i === 14 + id) return r.replaceAll('wk', 'aa');
    if (i === 19 && t > 65) return r.replaceAll('m', 'a');
    return r
  });
  sprite(rows, uniforms, -11, -51);
  if (t > 65) {
    line(-3, -32, 0, -31, uniforms.m);
    line(0, -31, 3, -32, uniforms.m)
  }
  g.restore()
}

function duo (t, space, ground, settings = {}) {
  for (let id of [0, 1]) {
    const x = C + (id ? space : -space);
    shadow(x, ground, settings.zoom === 1 ? 18 : 32, '#11285672');
    friend(id, x, ground, t, settings)
  }
}

function names (space, y) {
  for (let id of [0, 1]) {
    let x = C + (id ? space : -space);
    box(x - 22, y - 6, 44, 12, '#071838e0');
    box(x - 22, y - 6, 2, 12, id ? '#ffbf57' : '#61edff');
    label(id ? 'P2 · 你' : 'P1 · 我', x, y + .4, 7.4, id ? '#ffe090' : '#aaf4ff')
  }
}

function christmas (t) {
  g.drawImage(back, 0, 0);
  twinkle(t);
  if (t > 65) fireworks(t - 49);
  g.drawImage(resize.land, 0, 0);
  smoke(t);
  if (t > 65) sleigh(t - 49);
  snowfall(t, false);
  lightTree(t);
  g.drawImage(front, 0, 0);
  const d = min(90, W * .246),
    z = W < 140 ? 1 : 2;
  duo(t, d, 331, {
    zoom: z,
    wave: t > 81 && t < 85
  });
  names(d, 343);
  if (t > 65 && t < 76) {
    let k = ease(t, 65.6, 73.4),
      x = C - d + 24 + (2 * d - 48) * k;
    const y = 301 - 89 * sin(k * PI);
    g.globalAlpha = pulse(t, 65.4, 75, .8);
    glow(x, y, 25, '#ffc752', .51);
    envelope(x, y, 1, t > 73.3);
    g.globalAlpha = 1
  } else {
    const k = pulse(t, 75, 85.5, 1.1);
    if (k) {
      g.globalAlpha = k;
      sprite(heart, {
        r: red,
        p: '#ffcaa0'
      }, C - 7, 30 + sin(t * 3) * 2, 2);
      glow(C, 37, 19, '#ff4028', .36);
      g.globalAlpha = 1
    }
  }
  snowfall(t, true)
}
// Original miniature symbols on the two CRT screens.
const games = ['双人联机', '红警 2', '帝国时代 2', '星际争霸', '魔兽争霸', '电脑课', '杀毒中', '网吧'];
const pixelColors = {
  d: '#0b1c34',
  b: '#385170',
  s: '#86aecc',
  w: ice,
  g: amber,
  y: sun,
  r: red,
  h: '#ad273c',
  t: '#41d7d2'
};

function monitor (t, id, x, y, mode) {
  const accent = id ? '#ffaf53' : '#74edff';
  box(x - 21, y + 27, 42, 7, '#485473');
  box(x - 23, y + 30, 46, 3, '#b3bace');
  box(x - 35, y - 30, 70, 59, ink);
  box(x - 34, y - 29, 68, 57, '#6d799a');
  box(x - 34, y - 29, 67, 54, '#c4c6cf');
  box(x - 33, y - 29, 66, 2, '#fff6df');
  box(x - 31, y - 26, 61, 44, '#495573');
  box(x - 30, y - 25, 59, 42, '#0a1a33');
  for (let i = 0; i < 6; i++) box(x - 29 + i * 2, y + 20, 1, 3, '#73849c');
  box(x + 22, y + 20, 4, 2, '#04a69a');
  dot(x + 23, y + 20, '#9bff66');
  g.save();
  g.beginPath();
  g.rect(x - 30, y - 25, 59, 42);
  g.clip();
  g.translate(x, y);
  const u = round(4 * sin(t * 2 + id)),
    k = t % 1;
  if (mode === 8) {
    box(-30, -25, 59, 42, id ? '#0c1525' : '#123356');
    if (id) {
      if (sin(t * 4) > 0) box(-4, -5, 7, 2, '#799ab2');
    } else {
      sprite(['.wwwwwwww.', 'wbwwwwwbbw', 'wbwwwwwbbw', 'wbbbbbbbbw', 'wbbbbbbbbw', 'wwwwwwwwww', 'wwbbbbbbww', 'wwbbbbbbww', 'wwwwwwwwww'], pixelColors, -5, -11);
      for (let i = 0; i < 8; i++) box(-16 + 4 * i, 5, 3, 2, i < (t - 60) * 2 ? '#68fdeb' : '#385170')
    }
  } else if (mode === 0 || mode === 7) {
    for (let n = 0; n < 12; n++) box(-22 + n * 4, -21, 1, 32, '#184060');
    for (let n = 0; n < 9; n++) box(-25, -21 + n * 4, 50, 1, '#184060');
    for (let i = 0; i < 6; i++) box(-19 + 7 * i, 7 - 3 * i, 4, 4 + 3 * i, i < (t * 3) % 8 ? accent : '#306285');
    if (mode === 7) label('¥ 0.00', x, y - 6, 10, sun)
  } else if (mode === 1) {
    box(-30, -25, 59, 42, '#b95849');
    disk(11, -12, 9, '#ffbe53');
    for (let i = 0; i < 18; i++) box(i * 4 - 32, 3 + 6 * sin(i + id), 5, 16, '#512942');
    g.translate(-13 + u, 0);
    g.scale(2, 2);
    sprite(['.....rrr.......', '....rrrrrbbbbbb', '...rhhrhr......', '.rrrgrrrgrrr...', 'bbbbbbbbbbbbb..', '.dsdsdsdsdsd...', '..ddddddddd....'], pixelColors, 0, -2);
    if (k < .34) sparkle(15, -1, 2, sun)
  } else if (mode === 2) {
    box(-30, -25, 59, 42, '#4e9ec4');
    box(-30, 7, 59, 12, '#518155');
    for (let i of [-14, 0, 14]) {
      const h = i ? 0 : -7;
      box(i - 5, h - 5, 11, 17 - h, '#735459');
      box(i - 4, h - 4, 8, 15 - h, '#f3c384');
      for (let j = 0; j < 7; j++) box(i - j, h - 11 + j, 2 * j + 1, 1, id ? '#bf3047' : '#2454a8');
      box(i, h - 1, 2, 4, ink);
      if (!i) {
        box(0, 4, 5, 8, ink);
        box(0, h - 8, 1, -6, ink);
        box(1, h - 14, 6 + u / 2, 3, red)
      }
    }
  } else if (mode === 3) {
    for (let i = 0; i < 31; i++) dot((i * 37 - floor(t * 13) % 60) % 60 - 30, i * 17 % 42 - 25, ice);
    disk(-14, -13, 8, '#6855bc');
    line(-25, -9, -3, -16, '#83cbff');
    sprite(['.....sw......', '....swwb.....', '..bstwwtsb...', '.bsstsstssb..', 'bwsbbssbbswb.', '...dgrrgd....', '....gyyg.....'], pixelColors, -5 + u, -7);
    line(1 + u, 0, 1 + u, 6 + 3 * sin(t * 29), amber, 2);
    glow(u, 3, 9, '#ff6d36', .65);
    box(u, -(t * 43 % 25) - 9, 1, 5, '#57fafd')
  } else if (mode === 4) {
    glow(0, -3, 27, '#0dbc8c', .48);
    for (let d of [1, -1]) {
      line(d * 14, 10, -d * 12, -17, '#719bbf', 4);
      line(d * 14, 10, -d * 12, -17, '#fffaca', 2);
      line(d * 5, 12, d * 15, 2, '#ffaa44', 3);
      box(d * 14, 10, 4, 4, red)
    }
    sparkle(1, -2, round(3 + 2 * sin(7 * t)), sun)
  } else {
    for (let j = 0; j < 5; j++) {
      box(-23, -19 + j * 5, 6, 2, '#ee7891');
      box(-15, -19 + j * 5, round(10 + 9 * sin(j * 6.9 + t)), 2, '#7dfcd9')
    }
    if (mode === 6) {
      const f = clamp((t - 34) / 3);
      box(-23, 9, 46, 4, '#214367');
      box(-23, 9, 46 * f, 4, '#6bffb5');
      if (f < 1) {
        disk(12, -7, 7, red);
        sparkle(12, -7, 9, red);
        box(10, -10, 2, 5, ink);
        box(14, -10, 2, 5, ink)
      } else {
        line(7, -7, 12, -2, '#56f399', 3);
        line(12, -2, 22, -14, '#56f399', 3)
      }
    } else box(-23, 8, 4, 5, sin(t * 10) > 0 ? accent : ink)
  }
  for (let i = -25; i < 17; i += 3) box(-30, i, 59, 1, '#04182923');
  g.restore();
  glow(x, y, 46, accent, .09)
}

function cafe (t) {
  const mode = t > 59 ? 8 : [13.3, 17.7, 22.1, 26.5, 30.9, 34, 38].filter(v => v <= t).length;
  gradient(0, 360, ['#060d29', '#0c1a40', '#252559', '#542552', '#110e2a']);
  for (let i = -ceilSpace(); i <= ceilSpace(); i++) {
    let x = C + 160 * i;
    box(x - 76, 136, 153, 113, '#0b1230');
    box(x - 72, 139, 145, 103, '#172e56');
    for (let k = 0; k < 19; k++) {
      let h = 40 + round(21 * cos(k * 8.14));
      box(x - 71 + 8 * k, 227 - h, 8, h, '#10173b');
      for (let j = 0; j < 5; j++) box(x - 70 + k * 8, 226 - h + 6 * j, 3, 2, k % 3 ? amber : '#5cb8ee')
    }
    box(x - 1, 139, 3, 88, ink);
    box(x - 72, 152, 145, 2, '#293665');
    for (let j = 0; j < 6; j++) box(x - 72, 139 + j * 4, 145, 2, '#090f2977')
  }
  box(0, 245, W, 35, '#9d5a50');
  box(0, 247, W, 3, '#e79b6b');
  box(0, 275, W, 6, '#41233b');
  box(0, 282, W, 2, '#c05347');
  gradient(285, 360, ['#362343', '#100d29']);
  for (let d of [-1, 1]) {
    let x = C + d * 39;
    for (let n = 1; n <= ceilSpace(); n++) monitor(t, d === 1, x + 160 * d * n, 214, mode === 8 ? 8 : 0);
    monitor(t, d === 1, x, 214, mode);
    box(x - 21, 251, 43, 9, '#989db0');
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 10; k++) box(x - 20 + k * 4, 251 + j * 3, 3, 2, '#e7e2da')
  }
  glow(C, 152, 65, '#306aff', .17);
  const title = mode === 8 ? '双人存档' : mode === 6 && t > 37 ? '查杀完成' : games[mode];
  box(C - 48, 145, 96, 23, '#0a1235');
  box(C - 47, 146, 94, 1, '#ea5782');
  box(C - 47, 166, 94, 1, '#7662c4');
  label(title, C, 157, 11, '#ffdf95');
  for (let i = 0; i < 4; i++)
    for (let d of [-1, 1]) box(C + d * (52 + i * 5), 156, 2, round(6 * sin(t * 4 + i)), d < 0 ? '#62ffff' : '#fd729b');
  const d = min(40, W * .23);
  if (mode === 8) {
    shadow(C - d, 333, 32, '#11285672');
    friend(0, C - d, 333, t, {
      zoom: W < 140 ? 1 : 2
    });
    const x = C + d;
    box(x - 17, 310, 4, 26, ink);
    box(x + 14, 310, 4, 26, ink);
    box(x - 21, 265, 42, 45, ink);
    box(x - 19, 267, 38, 41, '#354467');
    box(x - 18, 270, 36, 35, '#253452');
    box(x - 23, 302, 46, 12, ink);
    box(x - 22, 302, 44, 7, '#495879');
    box(x - 22, 302, 44, 2, '#6984a6');
    label('等待 P2 加入' + '.'.repeat(floor(t * 3) % 4), x, 344, 6.6, '#ffde84');
    label('P1 · 我', C - d, 344, 7.4, '#aaf4ff')
  } else {
    duo(t, d, 333, {
      zoom: W < 140 ? 1 : 2,
      wave: t > 31.5 && t < 33 || t > 29 && t < 30.7
    });
    names(d, 345);
    const chat = [
      [10, 0, '老地方？'],
      [11, 1, '给你留着呢'],
      [15, 0, '快造坦克！'],
      [16, 1, '来了！'],
      [19, 1, '还缺木头'],
      [23, 0, '看天上！'],
      [27.9, 0, '最后一局？'],
      [28.8, 1, '再来一局！'],
      [31, 0, '这步怎么弄？'],
      [32, 1, '我教你'],
      [34, 0, '中毒了…'],
      [35, 1, '我来！'],
      [38.4, 1, '搞定！'],
      [39.5, 0, '真免费啊']
    ];
    for (let [at, id, text] of chat) {
      if (t < at || t > at + 2.25) continue;
      const x = C + (id ? 1 : -1) * min(39, W * .224),
        y = 127 + round(4 * (1 - ease(t, at, at + .18)));
      const w = round(text.length * 7 + 10),
        c = id ? '#ffde94' : '#a2f5ff';
      box(x - w / 2 - 1, y - 8, w + 2, 16, ink);
      box(x - w / 2, y - 7, w, 14, c);
      for (let i = 0; i < 4; i++) box(x - 3 + i, y + 7 + i, 6 - i, 1, c);
      label(text, x, y + .5, 6.8, ink)
    }
  }
}

function ceilSpace () {
  return Math.ceil(W / 320)
}

function evening (t) {
  gradient(0, 320, ['#080e30', '#1d285d', '#604b88', '#f77761', '#ffbf67', '#bb6692']);
  const sx = C + min(86, W * .26),
    sy = 178 + 9 * sin(t * .4);
  glow(sx, sy, 62, '#ffb32f', .46);
  disk(sx, sy, 21, '#ffe690');
  for (let i = 0; i < 32; i++) {
    const x = (i * 77 + t * 1.6) % (W + 80) - 40;
    box(x, 143 + i * 73 % 62, 18 + 14 * cos(i), 1, '#ffc79488')
  }
  for (let i = 0; i < 4; i++) {
    const x = round((t - 41) * 6 + i * 10 + C - min(W * .4, 109)),
      y = round(149 + i * 6);
    line(x, y, x - 4, y + 2 * sin(t * 5 + i) - 1, ink);
    line(x, y, x + 4, y + 2 * sin(t * 5 + i) - 1, ink)
  }
  for (let i = 0; i < 4; i++) {
    for (let x = 0; x < W; x++) {
      const h = 195 + 18 * i + sin(x * .086 + i) * 5 + 13 * cos(x * .047 + 3 * i) + 12 * sin(x * .02 + i) + 2 * cos(x * .27);
      box(x, h, 1, 325 - h, ['#b55874', '#7c436b', '#483360', '#1d2143'][i])
    }
  }
}

function ridgeY (x) {
  return 290 - 27 * Math.tanh((x - C) / 54)
}

function hike (t) {
  evening(t);
  const f = ease(t, 42, 50.4);
  for (let x = 0; x < W; x++) {
    const y = ridgeY(x) + sin(x) * 1.3;
    box(x, y, 1, 370 - y, '#101932');
    box(x, y, 1, 2, '#d98152');
    if (x % 7 === 0) box(x, y + 3, 4, 2 + sin(x) * 2, '#613449')
  }
  for (let i = -1; i < ceilSpace() * 2; i++) {
    let x = C + (i % 2 ? 1 : -1) * (60 + abs(i) * 73);
    for (let j = 0; j < 9; j++) {
      let u = x + j * 8,
        y = ridgeY(u) + 17 + (j % 3) * 7;
      box(u, y, 7, 2, '#303055')
    }
  }
  for (let i = 0; i < 31; i++) {
    let x = C - 98 + i * 6;
    box(x, ridgeY(x) + 5, 5, 2, '#73444a')
  }
  const flag = C + min(W * .385, 86);
  box(flag, ridgeY(flag) - 62, 2, 63, '#321f42');
  for (let i = 0; i < 19; i++) box(flag - i, ridgeY(flag) - 62 + 2 * sin(i * .36 - t * 4), 1, 12 - i * .28, red);
  const x = C + (2 * f - 1) * min(56, W * .19);
  for (let id of [1, 0]) {
    const u = x + (id ? 20 : -20),
      y = ridgeY(u);
    shadow(u, y, 17, '#100d29');
    friend(id, u, y, t, {
      zoom: 1,
      walk: f < .95,
      pack: true,
      wave: f > .96
    })
  }
  label('▲   我 们 的 山 顶   ▲', C, 340, 7.4, '#ffd991')
}

function station (t) {
  evening(t);
  const k = ease(t, 55, 64);
  const x = round(C + min(W * .22, 65) + (W * .57 + 125) * k);
  box(0, 235, W, 125, '#322949');
  for (let i = 0; i < 4; i++) box(0, 262 + 7 * i, W, 3, i % 2 ? '#e98b59' : ink);
  // A short train leaves the platform with the second player in the window.
  for (let i = -1; i < ceilSpace() + 2; i++) {
    let a = x + 115 * i - 55,
      y = 184;
    for (let u of [16, 90]) {
      disk(a + u, 258, 10, ink);
      disk(a + u, 258, 5, '#4d526b')
    }
    box(a, y, 112, 72, ink);
    box(a + 3, y - 3, 106, 5, '#77819a');
    box(a + 1, y + 1, 110, 66, '#166060');
    box(a + 1, y + 4, 110, 3, '#509489');
    box(a + 1, y + 48, 110, 4, '#ffcf68');
    box(a + 1, y + 62, 110, 6, '#144058');
    for (let j of [9, 43, 77]) {
      box(a + j - 2, y + 9, 30, 34, ink);
      box(a + j, y + 11, 26, 30, '#ffa14d');
      box(a + j + 1, y + 12, 24, 24, '#ffdb85');
      box(a + j, y + 12, 26, 2, ice);
      if (i === 0 && j === 43) {
        g.save();
        g.beginPath();
        g.rect(a + j, y + 11, 26, 30);
        g.clip();
        friend(1, x, y + 64, t, {
          zoom: 1,
          wave: true
        });
        g.restore()
      } else {
        box(a + j + 12, y + 11, 2, 30, '#90534c');
        box(a + j, y + 22, 26, 2, '#90534c')
      }
    }
  }
  gradient(282, 360, ['#d4835e', '#6a405d', '#221937']);
  for (let i = 0; i < W; i += 18) box(i, 284, 14, 2, '#ffce75');
  for (let i = 0; i < 5; i++) box(0, 297 + i * i * 3, W, 1, '#6f3a5a');
  const start = C - min(W * .22, 65);
  shadow(start, 327, 26, '#362245');
  friend(0, start, 327, t, {
    zoom: 1,
    wave: t < 61
  });
  box(start - 2, 192, 3, 83, ink);
  box(start - 28, 169, 56, 25, ink);
  box(start - 27, 170, 54, 23, '#faf1ce');
  label('故 乡', start, 182, 10, ink);
}
