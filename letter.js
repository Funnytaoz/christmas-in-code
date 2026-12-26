'use strict';
// Hand-lettered pixel alphabet. Each bit describes one stitch of gold.
const abc = {
  M: [0x183, 0x1c7, 0x1ef, 0x1ff, 0x1bb, 0x193, 0x183, 0x183, 0x183],
  e: [0, 0, 0x1e, 0x33, 0x33, 0x3f, 0x30, 0x31, 0x1e],
  r: [0, 0, 0x37, 0x3b, 0x33, 0x30, 0x30, 0x30, 0x30],
  y: [0, 0, 0x33, 0x33, 0x33, 0x33, 0x33, 0x37, 0x1f, 3, 0x33, 0x1e],
  C: [0x3e, 0x63, 0xc3, 0xc0, 0xc0, 0xc0, 0xc3, 0x63, 0x3e],
  h: [0x30, 0x30, 0x36, 0x3b, 0x33, 0x33, 0x33, 0x33, 0x33],
  i: [3, 0, 3, 3, 3, 3, 3, 3, 3],
  s: [0, 0, 0x1f, 0x30, 0x30, 0x1e, 3, 3, 0x3e],
  t: [0xc, 0xc, 0x3f, 0xc, 0xc, 0xc, 0xc, 0xd, 6],
  m: [0, 0, 0x1ee, 0x1bb, 0x1bb, 0x1bb, 0x1bb, 0x1bb, 0x1bb],
  a: [0, 0, 0x1e, 3, 0x1f, 0x33, 0x33, 0x37, 0x1b],
  ' ': [0]
};

function lettering (str, x, y, size, t) {
  const widths = [...str].map(ch => ch === ' ' ? 5 : max(...abc[ch]).toString(2).length);
  let start = round(x - (widths.reduce((a, b) => a + b + 1, 0) - 1) * size / 2);
  const pixels = [];
  [...str].forEach((ch, n) => {
    const w = widths[n],
      bob = round(.18 * size * sin(t * 2.7 + n * .74));
    abc[ch].forEach((mask, j) => {
      for (let i = 0; i < w; i++)
        if (mask & (1 << (w - i - 1)))
          pixels.push([start + i * size, round(y + j * size) + bob, j])
    });
    start += (w + 1) * size
  });
  for (let [offset, color] of [
      [1, '#812f3e'],
      [.64, '#df6939'],
      [0, null]
    ]) {
    for (let [x0, y0, j] of pixels) {
      pen.fillStyle = color || (j < 4 ? '#fffbd2' : j < 7 ? '#ffeb9b' : '#ffd36d');
      pen.fillRect(x0, y0 + round(size * offset), size, size)
    }
  }
}

function heading (t, a) {
  if (a <= 0) return;
  const w = words.width,
    x = w / 2,
    s = max(1, floor(min(w * .0087, scale * 3.48)));
  const stacked = W < 320;
  const unit = stacked ? max(1, floor(min(w * .0135, scale * 3.65))) : s;
  const top = (stacked ? 72 : 74) * scale - (stacked ? 11 : 5) * unit + (1 - a) * 7 * scale;
  pen.save();
  pen.globalAlpha = a;
  pen.shadowBlur = 0;
  if (stacked) {
    lettering('Merry', x, top - 3 * unit, unit, t);
    lettering('Christmas', x, top + 10 * unit, unit, t)
  } else lettering('Merry Christmas', x, top, unit, t);
  let y = top + unit * (stacked ? 23 : 14) + 5 * scale;
  const fs = min(10 * scale, w / 23);
  pen.fillStyle = '#ffedbd';
  pen.font = 'bold ' + fs + 'px "PingFang SC","Microsoft Yahei",sans-serif';
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  [...'圣诞快乐'].forEach((ch, i) => pen.fillText(ch, x + (i - 1.5) * fs * 1.65, y));
  for (let d of [-1, 1]) {
    const k = fs * .14;
    pen.fillStyle = '#ffce78';
    pen.fillRect(x + d * fs * 4, y, d * fs * 2, k * .61);
    pen.fillStyle = '#ff6161';
    heart.forEach((row, j) => [...row].forEach((ch, i) => {
      if (ch !== '.') pen.fillRect(round(x + d * fs * 7.1 + (i - 3) * k), round(y + (j - 3) * k), Math.ceil(k), Math.ceil(k))
    }))
  }
  pen.restore()
}
const script = [
  '// 借一颗星号，写封信。',
  'const snow = sky.pick("*")',
  'const letter = snow.fold()',
  'letter.to = "正在看雪的你"',
  '// 找个靠谱的邮差……',
  'const cat = town.find("小橘")',
  'cat.wear("红围巾")',
  'cat.deliver(letter)',
  '// 听，有爪子踩雪的声音。',
  'await letter.open()'
];

function scrollCode (t) {
  const a = pulse(t, 4, 24.38, .6);
  if (!a) return;
  const cx = words.width / 2,
    f = min(8.65 * scale, words.width / 22.4);
  const row = f * 1.65,
    beat = (t - 4) / 2.06,
    cy = (portrait ? 88 : 82) * scale;
  pen.save();
  pen.font = 'bold ' + f + 'px Menlo,Consolas,"Courier New",monospace';
  pen.textAlign = 'left';
  pen.textBaseline = 'middle';
  const block = max(...script.map(s => pen.measureText(s).width)) + f * 2.5;
  if (block > words.width * .91) {
    pen.translate(cx, 0);
    pen.scale(words.width * .91 / block, 1);
    pen.translate(-cx, 0)
  }
  script.forEach((s, i) => {
    const age = beat - i;
    if (age < 0 || age > 5) return;
    const pos = 1.5 - age,
      y = cy + pos * row;
    const fade = (.99 - .8 * smooth((-pos - .15) / 2.92)) * ease(age, 4.52, 3.8);
    pen.globalAlpha = a * fade;
    let x = cx - block * .5;
    pen.fillStyle = '#83a5cf';
    pen.fillText(String(i + 1).padStart(2, '0'), x, y);
    x += f * 2.23;
    const shown = s.slice(0, Math.ceil(s.length * clamp(age * 1.64)));
    const parts = s.startsWith('//') ? [shown] : shown.match(/"[^"]*"?|\w+|./gu) || [];
    for (let part of parts) {
      pen.fillStyle = part.startsWith('//') ? '#8ff5d5' : part.startsWith('"') ? '#ffdb85' : /^(const|await)$/.test(part) ? '#ff92ab' : /^(fold|wear|deliver|open|pick|find)$/.test(part) ? '#8bdcff' : '#f3f5ff';
      pen.fillText(part, x, y);
      x += pen.measureText(part).width
    }
    if (age < 1 && sin(t * 12) > -.4) {
      pen.fillStyle = '#ffdb76';
      pen.fillRect(x + f * .08, y - f * .5, f * .14, f)
    }
  });
  pen.restore()
}

function blessing (t) {
  const a = pulse(t, 26.2, 35.6, 1.1);
  if (!a) return;
  let fs = min(words.width / 15.8, scale * 12.6);
  const x = words.width / 2;
  pen.save();
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.font = '600 ' + fs + 'px "Songti SC","STSong","Noto Serif CJK SC",serif';
  ['愿你走过再大的雪，', '推开门，总有人喊你吃饭。'].forEach((s, j) => {
    [...s].forEach((ch, i) => {
      let k = ease(t, 26.3 + j * 2.38 + i * .135, 27.04 + j * 2.38 + i * .135);
      pen.globalAlpha = k * a;
      pen.fillStyle = j ? '#ffebac' : '#fff9e6';
      pen.shadowBlur = 12;
      pen.shadowColor = '#ffad4555';
      pen.fillText(ch, x + (i - s.length / 2 + 1) * fs * 1.11, (72 + 24 * j) * scale + (1 - k) * fs * .5)
    })
  });
  pen.restore()
}

function envelope (x, y, s, open = false) {
  g.save();
  g.translate(round(x), round(y));
  g.scale(s, s);
  if (open) {
    for (let i = -9; i <= 9; i++) box(i, -13 + abs(i), 1, 11 - abs(i), '#de7654');
    box(-7, -10, 15, 12, '#fffada');
    box(-6, -9, 12, 1, '#ffb165')
  }
  box(-10, -6, 21, 14, '#5e2941');
  box(-9, -5, 19, 12, '#fff5cd');
  for (let i = 0; i < 9; i++) {
    dot(-9 + i, 5 - i * .67, '#ebac6d');
    dot(9 - i, 5 - i * .67, '#ebac6d');
    if (!open) {
      box(-9 + i, -5, 1, 1 + i * .7, '#ffd484');
      box(9 - i, -5, 1, 1 + i * .7, '#ffd484')
    }
  }
  sprite(heart, {
    r: red,
    p: '#ffada3'
  }, -3, -2);
  g.restore()
}
const fur = {
  d: '#53233b',
  o: '#ed7728',
  a: '#ffb13c',
  l: '#ffda7b',
  w: '#fff4d5',
  b: '#312139',
  p: '#ff815f',
  r: '#ed233e',
  h: '#ff6861',
  v: '#9a1538'
};
const face = [
  '..dd..........dd..',
  '.daod........doad.',
  '.daloddddddddolad.',
  '.dalpaoaooaoaplad.',
  '.daaaaoaooaoaaaad.',
  '.daaaaaaaaaaaaaad.',
  'daaaaaaallaaaaaaad',
  'daabbaalwwlaabbaad',
  'daabbaawppwaabbaad',
  'dappwwwbwwbwwwppad',
  '.dowwwwwbbwwwwwod.',
  '..doowwwwwwwwood..',
  '...drrrrrrrrrrd...',
  '...drhhrrrrrvvd...'
];

function courier (t) {
  const start = portrait ? -W * .32 : -min(W * .4, 224),
    home = min(85, W * .255);
  const travel = ease(t, 13, 22);
  let x = round(C + home + (start - home) * travel * (1 - ease(t, 31, 35.6)));
  for (let j = 0; j < 20; j++) {
    const u = j / 20;
    if (u > travel || t > 31.8 + u * 3.1) continue;
    const px = C + home + (start - home) * u,
      py = 329 - 4 * sin(u * PI) + j % 2 * 3;
    g.globalAlpha = pulse(t, 13, 35, .6) * .68;
    box(px, py, 3, 2, '#638ad0');
    box(px, py + 2, 3, 1, ice)
  }
  g.globalAlpha = 1;
  let step = floor(t * 7.7),
    moving = (t > 13.3 && t < 21.8) || (t > 31.3 && t < 35.5);
  let y = round(330 - 4 * sin(travel * PI) + (moving ? step % 2 * 2 : 0)),
    s = 1;
  g.save();
  g.translate(x, y);
  g.scale(s, s * .25);
  disk(0, 0, 14, '#5674b7');
  g.restore();
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  // A striped tail, little boots, then the wind-blown scarf.
  for (let k = 0; k < 16; k++) {
    const u = -4 - k * .86 + 2 * cos(k * .38 + t * 3),
      v = -5 - k * .61 + sin(k * .33 + t * 3) * 1.5;
    disk(u, v, 2.4, k > 12 ? fur.w : k % 6 < 3 ? fur.a : fur.o)
  }
  disk(0, -8, 8, fur.d);
  disk(0, -8, 7, fur.a);
  disk(1, -8, 5, fur.w);
  for (let d of [-1, 1]) {
    const lift = moving ? (step + (d === 1 ? 1 : 0)) % 2 * 3 : 0;
    box(4 * d - 2, -6 - lift, 5, 7, fur.d);
    box(4 * d - 2, -6 - lift, 4, 5, fur.o);
    box(4 * d - 2, -3 - lift, 4, 3, fur.w)
  }
  for (let i = 0; i < 15; i++) box(-5 - i, -15 + sin(t * 6 + i * .39) * 1.5 + i * .23, 1, 4, i === 12 ? sun : red);
  const blink = t % 4.6 < .19 || t > 26 && t < 29;
  sprite(face.map((r, j) => blink && j === 7 ? r.replaceAll('b', 'a') : r), fur, -9, -26 + round(sin(t * 3) * .65));
  g.restore();
  if (t > 9 && t < 26) {
    let k = ease(t, 9.3, 14),
      m = ease(t, 22.55, 25.23);
    let u = (C + (x - C) * k + sin(k * PI) * 24) * (1 - m) + C * m;
    let v = (127 + (y - 8 - 127) * k) * (1 - m) + 47 * m;
    const a = pulse(t, 9, 26, .55);
    g.globalAlpha = a;
    glow(u, v, 19, '#ffbe48', .42);
    envelope(u, v, 1 + ease(t, 24.1, 24.85), t > 25.04);
    g.globalAlpha = 1
  }
  if (t >= 7.2 && t < 9.5) {
    const k = ease(t, 7.2, 9.5);
    const u = C + min(W * .31, 61) * (1 - k),
      v = 99 + 28 * k + 8 * sin(k * PI);
    glow(u, v, 13, '#ffb445', .69);
    sparkle(u, v, 4, sun);
    line(u - 3, v - 3, u + 3, v + 3, sun);
    line(u + 3, v - 3, u - 3, v + 3, sun)
  }
  if (t > 25.4 && t < 35.8) {
    g.globalAlpha = pulse(t, 25.4, 35.8, .65);
    sprite(heart, {
      r: red,
      p: '#ffcaa0'
    }, C - 7, 35 + sin(t * 3) * 2, 2);
    glow(C, 42, 19, '#ff4028', .36);
    g.globalAlpha = 1
  }
}

function fireworks (t) {
  for (let [time, dx, y, color] of [
      [24.8, 0, 51, '#ffd76b'],
      [26, -.34, 76, '#fa9c60'],
      [27.6, .33, 52, '#63ece4'],
      [30.4, -.31, 46, '#ff7b99'],
      [32, .31, 89, '#ffed93'],
      [35.3, .27, 44, '#ffa14d'],
      [36.2, -.32, 68, '#ff7587']
    ]) {
    const a = t - time;
    if (a < 0 || a > 2.65) continue;
    const x = C + dx * min(W, 580);
    for (let i = 0; i < 50; i++) {
      let angle = i * 2.4,
        r = (1 - Math.exp(-a * 2.1)) * (21 + 16 * sin(i * 31.4 + i)) * min(1, W / 320);
      let u = x + cos(angle) * r,
        v = (W < 350 && time < 35 ? min(y, 39) : y) + sin(angle) * r + 5 * a * a;
      g.globalAlpha = ease(a, 2.6, 1) * (.72 + .28 * sin(i + 15 * t));
      if (i % 5 === 0) sparkle(u, v, 1, color);
      else dot(u, v, color)
    }
    g.globalAlpha = 1
  }
}
// A tiny procession crosses the space between the letter and the treetop.
function sleigh (t) {
  if (t < 28.4 || t > 36.9) return;
  const x = round(W + 5 - (W + 128) * (t - 28.4) / 8.5),
    y = round(124 + 3 * sin(t * 2.7));
  const pal = {
    d: '#552136',
    t: '#a74b29',
    c: '#dc8338',
    r: '#ff3344',
    h: '#ff8081',
    g: '#ffd252',
    w: '#fffbdf',
    b: '#281329',
    p: '#ffb07c',
    a: '#69fddb'
  };
  const reins = [0, 24].map((k, i) => y + round(sin(t * 6 + i) * 2));
  for (let j = 0; j < 52; j++) {
    const u = x + 75 + j,
      v = y + 6 + round(sin(j * .32 + t) * j * .13);
    g.globalAlpha = (1 - j / 52) * (.52 + .48 * sin(t * 11 + j * 7.4));
    if (j % 9 === 1) sparkle(u, v, 1, sun);
    else dot(u, v, amber)
  }
  g.globalAlpha = 1;
  line(x + 6, reins[0] + 2, x + 29, reins[1] + 2, amber);
  line(x + 29, reins[1] + 2, x + 53, y + 4, amber);
  for (let i = 0; i < 2; i++) {
    const u = x + 24 * i,
      v = reins[i],
      jump = sin(t * 12 + i) > .1;
    sprite([
      '....g..g.........',
      '...gg.g.g........',
      '.....ggg..g......',
      '.....ggggg.......',
      '...ctttt..t......',
      '..cccbcttt.......',
      'rccccccc.........',
      '.gwwwwct.........',
      '.....grrg........',
      '.....wcttttttt.w.',
      '.....wcctttttttw.',
      '......wcccccttt..',
      '.......tt..ttt...',
      jump ? '.....tt......tt..' : '.......t...t.t...',
      jump ? '....b..........b.' : '.......b..b...b..'
    ], pal, u, v - 9);
    glow(u, v - 3, 4, '#ff4533', .64)
  }
  sprite([
    '........rrrrrw..............',
    '.......rrrrr.ww.............',
    '......wwwwww................',
    '......pbppww...gg...........',
    '.....wpppwww..gaag..g.......',
    '.....wwwwwrr..gaag.rrr......',
    '......wwrrrrr.gggg.rrr......',
    '....wwwrrrrrrragag.rrr.gg...',
    'gg..ww.rrrrrrraaaagggggg....',
    'ggr....gggggggggggrrrrg.....',
    '.grrrrrrrrrrrrrrrrrrrg......',
    '..grrrrrrrrrrrrrrrrrg.......',
    '...gdddddddddddddddg........',
    '....ggggggggggggggg.........',
    '.g....g.......g.............',
    '..gggggggggggggggggg........'
  ], pal, x + 48, y - 9)
}

function draw (t) {
  pen.clearRect(0, 0, words.width, words.height);
  g.drawImage(back, 0, 0);
  twinkle(t);
  fireworks(t);
  g.drawImage(resize.land, 0, 0);
  smoke(t);
  sleigh(t);
  snowfall(t, false);
  lightTree(t);
  g.drawImage(front, 0, 0);
  courier(t);
  snowfall(t, true);
  heading(t, 1 - pulse(t, 3.4, 36.4, .85));
  scrollCode(t);
  blessing(t);
  document.querySelector('#bar').style.transform = 'scaleX(' + t / 40 + ')'
}
const score = document.querySelector('#score'),
  sound = document.querySelector('#sound'),
  pause = document.querySelector('#pause');
let paused = false,
  music = false,
  time = 0,
  last = performance.now(),
  painted = -1;

function statusLabel (el, state, txt) {
  el.setAttribute('aria-pressed', String(state));
  el.setAttribute('aria-label', txt);
  el.title = txt
}

function sync () {
  statusLabel(pause, paused, paused ? '继续播放' : '暂停');
  statusLabel(sound, music, music ? '关闭音乐' : '开启音乐');
  if (!music || paused || document.hidden) {
    score.pause();
    return
  }
  score.currentTime = time;
  score.play().catch(e => {
    if (e.name !== 'AbortError') {
      music = false;
      statusLabel(sound, false, '重试音乐')
    }
  })
}
sound.onclick = () => {
  music = !music;
  sync()
};
pause.onclick = () => {
  paused = !paused;
  last = performance.now();
  sync()
};
document.addEventListener('visibilitychange', () => {
  last = performance.now();
  sync()
});
window.addEventListener('resize', () => {
  resize();
  draw(time)
});

function tick (now) {
  if (!paused && !document.hidden) {
    time = (time + max(0, now - last) / 1000) % 40;
    if (now - painted >= 1000 / 30 - 1) {
      draw(time);
      painted = now
    }
  }
  last = now;
  requestAnimationFrame(tick)
}
resize();
draw(0);
requestAnimationFrame(tick)
