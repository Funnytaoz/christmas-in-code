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
  [...'致我的老队友'].forEach((ch, i) => pen.fillText(ch, x + (i - 2.5) * fs * 1.25, y));
  for (let d of [-1, 1]) {
    const k = fs * .14;
    pen.fillStyle = '#ffce78';
    pen.fillRect(x + d * fs * 4.25, y, d * fs * 1.7, k * .61);
    pen.fillStyle = '#ff6161';
    heart.forEach((row, j) => [...row].forEach((ch, i) => {
      if (ch !== '.') pen.fillRect(round(x + d * fs * 7.1 + (i - 3) * k), round(y + (j - 3) * k), Math.ceil(k), Math.ceil(k))
    }))
  }
  pen.restore()
}
const script = [
  '// 老朋友，还记得吗？',
  'const 我 = 玩家(1)',
  'const 你 = 玩家(2)',
  '// 网吧里，并排两台电脑。',
  '我们.联机("红警2")',
  '// 满屏坦克，谁也不肯认输。',
  '我们.联机("帝国时代2")',
  '// 从几个村民，忙到一座城。',
  '我们.联机("星际争霸")',
  '// 刚打完地面，又打到太空。',
  '我们.联机("魔兽争霸")',
  '// 说好最后一局，又开一局。',
  '你.常教我("电脑技术")',
  '// 我问了再多遍，你也肯教。',
  '你.帮我杀毒(我的电脑)',
  '// 还记得咱俩在网吧，',
  '我们.凭技术("免费上网")',
  '// 有时也关掉电脑，',
  '我们.一起("爬山")',
  '// 没有小地图，没有快捷键。',
  '// 就这么一步一步，',
  '我们.到达("山顶")',
  '// 后来，你离开了家乡。',
  '你.去远方("上学")',
  '// 旁边那台电脑还在，',
  '// 却没人喊我再来一局了。',
  '存档.保留("我们的友谊")',
  '// 今晚，我又翻出这个存档。',
  'const 信 = 我.写给(你)',
  '信.写("谢谢你一直耐心教我")',
  '信.写("更谢谢你，陪我长大")',
  '信.寄往("老朋友身边")'
];

function scrollCode (t) {
  const a = pulse(t, 4.5, 75.6, .75);
  if (!a) return;
  const cx = words.width / 2,
    f = min(9.9 * scale, words.width / 19.8);
  const row = f * 1.65,
    beat = (t - 4.5) / 2.2,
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
      pen.fillStyle = part.startsWith('//') ? '#8ff5d5' : part.startsWith('"') ? '#ffdb85' : /^(const|await)$/.test(part) ? '#ff92ab' : /[一-龥]/.test(part) ? '#8bdcff' : '#f3f5ff';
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
  const a = pulse(t, 75.3, 85.4, .9);
  if (!a) return;
  let fs = min(words.width / 15.8, scale * 12.6);
  const x = words.width / 2;
  pen.save();
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.font = '600 ' + fs + 'px "Songti SC","STSong","Noto Serif CJK SC",serif';
  ['老朋友，圣诞快乐！', '下次见面，再来一局吧。'].forEach((s, j) => {
    [...s].forEach((ch, i) => {
      let k = ease(t, 75.6 + j * 2.38 + i * .135, 76.34 + j * 2.38 + i * .135);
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

const duration = 88;

function draw (t) {
  pen.clearRect(0, 0, words.width, words.height);
  let scene = t < 6.65 ? christmas : t < 42.1 ? cafe : t < 52.6 ? hike : t < 59.8 ? station : t < 65 ? cafe : christmas;
  scene(t);
  heading(t, 1 - pulse(t, 3.8, 86.05, .8));
  scrollCode(t);
  blessing(t);
  for (const cut of [6.65, 42.1, 52.6, 59.8, 65]) {
    const shutter = round(H / 2 * ease(abs(t - cut), .46, .015));
    if (shutter) {
      box(0, 0, W, shutter, ink);
      box(0, H - shutter, W, shutter, ink);
      if (shutter > 165) box(C - 70, 180, 140, 1, ice)
    }
  }
  document.querySelector('#bar').style.transform = 'scaleX(' + t / duration + ')'
}
const score = document.querySelector('#score'),
  sound = document.querySelector('#sound'),
  pause = document.querySelector('#pause');
let paused = false,
  music = true,
  time = 0,
  last = performance.now(),
  painted = -1;

function statusLabel (el, state, txt) {
  el.setAttribute('aria-pressed', String(state));
  el.setAttribute('aria-label', txt);
  el.title = txt
}

const tip = document.querySelector('#listen');
let blocked = false,
  attempt = 0;

function sync () {
  const id = ++attempt;
  statusLabel(pause, paused, paused ? '继续播放' : '暂停');
  statusLabel(sound, music, music ? '关闭音乐' : '开启音乐');
  tip.hidden = true;
  if (!music || paused || document.hidden) {
    score.pause();
    return
  }
  score.muted = false;
  score.currentTime = time;
  score.play().then(() => {
    if (id !== attempt) return;
    blocked = false;
    tip.hidden = true
  }).catch(e => {
    if (id !== attempt || e.name === 'AbortError') return;
    blocked = true;
    statusLabel(sound, false, '播放音乐');
    tip.hidden = false
  })
}
sound.onclick = () => {
  music = blocked || !music;
  blocked = false;
  sync()
};
document.addEventListener('click', e => {
  if (blocked && !e.target.closest('nav')) {
    music = true;
    sync()
  }
});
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
    time = (time + max(0, now - last) / 1000) % duration;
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
sync();
requestAnimationFrame(tick)
