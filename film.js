'use strict';

function help (t) {
  const v = t - 34.5,
    h = 191 + L * .35,
    d = min(133, W * .29);
  const teach = pulse(v, 1.1, 5.2, .6),
    syncKeys = pulse(v, 4.1, 10.65, .42);
  const high = pulse(v, 10.22, 12.41, .63),
    approach = e(v, 10.2, 11);
  // A single desktop. A cursor, a bug, a shield, then a free connection.
  local(0, h, min(1.13, W / 445));
  box('#657594', -146, -94, 292, 190);
  box('#b7c8e1', -142, -93, 282, 181);
  box(ink, -128, -81, 254, 144);
  box('#334a67', -53, 95, 106, 12);
  box('#778fb0', -84, 104, 168, 10);
  box(jade, 101, 72, 16, 8);
  if (v < 6.45) {
    const u = -36 + sin(t * 3) * 34,
      y = -9 + 9 * sin(t * 5);
    for (let i = 0; i < 6; i++) ln(red, 7, u - 37, y + 12 * i - 30, u + 37, y + 12 * i - 30);
    oval(red, u, y, 29, 39);
    oval(ink, u - 12, y - 8, 6);
    oval(ink, u + 12, y - 8, 6);
    ln(ink, 5, u - 9, y + 13, u + 8, y + 13);
    ln(red, 5, u - 10, y - 31, u - 21, y - 49);
    ln(red, 5, u + 10, y - 31, u + 21, y - 49);
    const x = mix(102, -66, e(v, 3.8, 6.32));
    box(jade, x, -77, 5, 132);
    if (v < 3.86) {
      local(68 + 17 * cos(t * 5), -12 + 16 * sin(t * 3), 1, -.38);
      poly(snow, -15, -24, -15, 14, -4, 7, 5, 28, 12, 24, 4, 4, 19, 4);
      end()
    }
  } else if (v < 8.6) {
    poly(jade, 0, -66, 51, -51, 46, 4, 32, 28, 0, 49, -32, 28, -46, 4, -51, -51);
    ln(ink, 13, -24, -11, -7, 11, 26, -32);
    burst(0, 0, (v - 6.45) / 1.2, 74, snow)
  } else {
    for (let j = 0; j < 3; j++) {
      let p = [];
      for (let i = -6; i <= 6; i++) {
        let b = i * .14,
          r = 33 + j * 22;
        p.push(-42 + sin(b) * r, 28 - cos(b) * r)
      }
      path(p, null, 8, (v * 4) % 4 >= j ? jade : '#378cdc', false)
    }
    oval(jade, -42, 29, 8);
    ring(gold, 65, -6, 37, 8);
    ln(gold, 6, 50, -23, 65, -6, 79, -23);
    ln(gold, 6, 65, -5, 65, 11);
    ln(gold, 6, 53, 0, 77, 0);
    ln(red, 9, 26, 32, 104, -43)
  }
  end();
  const gap = mix(d, 66, approach);
  for (let id of [0, 1]) {
    const i = id ? -1 : 1,
      point = id ? teach : 0,
      oh = id ? 0 : pulse(v, .03, 3.85);
    let arm = [mix(24, 72, max(point, syncKeys, high)), mix(49, -59, point) - high * 79 + syncKeys * (sin(26 * t) * 11 - 24)];
    actor(id, -gap * i, 574, .85, t, {
      run: approach * (1 - approach) * 3,
      tilt: -point * .23,
      lean: syncKeys * .17 - oh * .22,
      arm,
      face: oh ? 'oh' : v > 6.45 ? 'joy' : '',
      far: [23, -53 * oh + 42 - 70 * high]
    })
  }
  if (approach < .99) {
    local(0, 498 + 154 * approach);
    box('#7686ab', -78, -19, 156, 32);
    for (let i = -6; i <= 6; i++)
      for (let j = 0; j < 3; j++) box((j + i + floor(t * 8)) % 7 === 0 ? aqua : ink, i * 11 - 4, j * 9 - 15, 8, 7);
    end()
  }
  burst(0, 436, (v - 11) / 1.4, 87, gold)
}

function mountain (t) {
  let f = e(t, 47, 51.25),
    up = e(t, 51.3, 53.35),
    last = e(t, 53.35, 55.78);
  const pan = 195 * f + last * 97;
  oval('#ffb042', min(W * .26, 179) - pan * .15, 135 + L * .47, 58);
  for (let j = 0; j < 2; j++) {
    local(-pan * (j + 1) * .34, 0);
    for (let i = -ceilCount(); i <= ceilCount(); i++) {
      const x = i * 225 + j * 84,
        y = 132 + j * 103 + 56 * random(i * 6 + j);
      poly(j ? '#164461' : '#162954', x - 214, 456, x, y, x + 212, 456);
      poly(j ? '#295671' : '#295077', x - 214, 456, x, y, x + 12, 456);
      poly(j ? '#77a3b8' : '#4c81a1', x - 48, y + (456 - y) * .224, x, y, x + 49, y + (456 - y) * .224, x + 15, y + 35, x - 10, y + 65, x - 20, y + 48)
    }
    end()
  }
  const edge = 158 - pan;
  poly('#0c2731', -W / 2, 562, edge, 548, edge, 409, W / 2, 359, W / 2, B, -W / 2, B);
  ln('#95eeec', 10, -W / 2, 562, edge, 548, edge, 409, W / 2, 359);
  for (let i = 0; i < 10; i++) ln('#256358', 5, edge + i * 30, 419 - i * 2, edge + i * 30 - 7, 475 - i * 2);
  const flag = edge + min(312, W * .715);
  ln('#ffe8ba', 6, flag, 385, flag, 219);
  poly(red, flag, 218, flag + 60, 242 + 9 * sin(t * 5), flag, 269);
  star(flag + 16, 240, 10, gold);
  for (let i = 0; i < 3; i++) fir(-W * .49 + i * 84 - pan * .55, 562, 130 + i * 12, t, false);
  const pull = pulse(t, 50.43, 53.75, .65),
    win = e(t, 55, 55.7);
  let x1 = mix(39, edge + 67, e(t, 47, 50)) + 103 * up + last * 52;
  let x0 = mix(-91, edge - 63, f) + 116 * up + last * 16;
  x1 += 4 * sin(PI * up);
  let y1 = 548 - 152 * e(t, 48.42, 50.22) - 62 * sin(PI * e(t, 48.42, 50.22)) - 15 * last;
  let y0 = 550 - 151 * up - 41 * sin(PI * up) - 9 * last;
  for (let id of [0, 1]) {
    const d = id ? -1 : 1,
      x = id ? x1 : x0,
      y = id ? y1 : y0,
      run = pulse(t, 46.84, 50.4) + pulse(t, 53.1, 55.29);
    const pose = sin(t * 9 + id * 2);
    let hand = [24 + pose * 48 * run, 48 - 26 * run];
    const lean = (id ? pull * .21 : pull * .11) + run * .26;
    const duck = id ? pull * 33 : 0;
    let hx = (x0 + x1) / 2,
      hy = mix(396, 306, up);
    const a = (hx - x) * d / .7,
      b = (hy - y) / .7 + 80 - duck;
    hand = [mix(hand[0], a * cos(lean) + b * sin(lean), pull), mix(hand[1], b * cos(lean) - a * sin(lean) + 53, pull)];
    hand[1] -= win * 125;
    actor(id, x, y - 18 * win * abs(sin(t * 6)), .7, t, {
      dir: id ? (t < 49.26 || t > 54.75 ? 1 : -1) : 1,
      run,
      phase: t * 9 + id * 2,
      lean,
      duck,
      bag: true,
      arm: hand,
      far: [-35, 65 - win * 114],
      face: win ? 'joy' : '',
      hat: true
    })
  }
  if (pull > .92) star((x0 + x1) / 2, mix(396, 306, up), 13, gold)
}

function station (t) {
  const f = e(t, 60.9, 67.1),
    home = -min(113, W * .26),
    departure = min(94, W * .22);
  const x = departure + f * (W * .55 + 155);
  for (let i = -ceilCount(); i <= ceilCount(); i++) fir(203 * i, 361, 144 + 106 * random(i + 11), t, false);
  for (let j = 0; j < 2; j++) box('#6f8fa6', -W / 2, 403 + 25 * j, W, 7);
  for (let j = -1; j < ceilCount() + 1; j++) {
    local(x + j * 242, 0);
    for (let d of [-1, 1]) {
      oval('#2a415f', d * 71, 386, 27);
      ring('#a6b0bd', d * 71, 386, 17, 6)
    }
    box('#076760', -119, 171, 237, 204);
    box('#19ab83', -119, 166, 237, 12);
    ln(snow, 10, -109, 161, 108, 161);
    box(gold, -119, 321, 237, 12);
    box('#152b45', -119, 361, 237, 17);
    for (let i of [-1, 0, 1]) {
      const u = i * 95;
      box('#10324a', u - (i ? 19 : 56), 193, i ? 38 : 112, 116);
      box(j || i ? '#ff9b35' : ink, u - (i ? 15 : 51), 199, i ? 31 : 102, 103);
      if (j === 0 && !i) {
        g.save();
        g.beginPath();
        g.rect(-51, 199, 102, 103);
        g.clip();
        actor(1, -2, 352, .5, t, {
          dir: -1,
          arm: [71, -45 + 21 * sin(t * 10)],
          tilt: sin(t * 6) * .18,
          bag: true,
          face: 'sad'
        });
        g.restore()
      } else {
        box(cream, u - 4, 199, 8, 103);
        box(cream, u - (i ? 15 : 51), 245, i ? 31 : 102, 7)
      }
    }
    end()
  }
  box('#142d47', -W / 2, 441, W, B - 440);
  for (let i = -ceilCount() * 5; i < ceilCount() * 5; i++) box('#ffbc4c', i * 50, 446, 34, 6);
  const wave = pulse(t, 57.6, 66.3, .74);
  actor(0, home, 582, .83, t, {
    lean: -.1,
    arm: [60, 56 - 113 * wave + wave * sin(t * 9) * 21],
    tilt: mix(-.18, .38, f),
    face: 'sad'
  });
  // A graduation cap on the traveller's luggage tag.
  if (t < 64) {
    local(x, 346, .72);
    poly(ink, -42, -6, 0, -21, 42, -6, 0, 10);
    ln(ink, 9, -20, 6, -18, 14, 18, 14, 20, 6);
    ln(gold, 4, 33, -1, 33, 18);
    end()
  }
}

function gift (t) {
  const d = min(W * .295, 156),
    send = e(t, 69.1, 73.75),
    open = e(t, 75, 76),
    receive = e(t, 71, 74.9);
  glade(t);
  fir(0, 488, 357, t);
  shade();
  for (let id of [0, 1]) {
    const s = id ? -1 : 1,
      carry = id ? receive : 1 - e(t, 69.13, 70.3);
    const x = -s * (d + (id ? 1 - receive : receive) * (W * .5 + 140));
    if (abs(x) > W * .5 + 128) continue;
    actor(id, x, 567, .94, t, {
      arm: [74, 20 - 78 * (id ? open : send)],
      far: [68, 24],
      face: open ? 'joy' : '',
      lean: .15 * carry,
      run: id ? sin(receive * PI) : 0
    })
  }
  const x = mix(-d + 74, d - 74, send) + sin(send * T) * min(93, W * .24),
    y = 482 - 275 * sin(send * PI);
  for (let j = 1; j <= 16; j++) {
    let a = send - j * .018;
    if (a < 0 || send > .99) continue;
    star(mix(-d + 74, d - 74, a) + sin(a * T) * min(93, W * .24), 482 - 275 * sin(a * PI), 9 - j * .42, gold, 4)
  }
  local(x, y, 1.17, sin(send * T) * .28);
  present(0, 0, 1);
  if (open) {
    box(red, -34, -49, 68, 17);
    box(gold, -6, -49, 12, 17);
    local(-67 * open, -53 - open * 61, 1, -open * .78);
    box(gold, -39, -9, 78, 18);
    end();
    local(0, -54 - open * 86, .42 + open * .83);
    oval(red, -15, -8, 20);
    oval(red, 15, -8, 20);
    poly(red, -35, -5, 35, -5, 0, 37);
    end()
  }
  end();
  burst(x, 356, (t - 75.38) / 1.4, 123, gold)
}

function draw (t) {
  now = t;
  g.setTransform(1, 0, 0, 1, 0, 0);
  box(night, 0, 0, W, H);
  g.translate(W / 2, -L);
  g.lineCap = 'round';
  g.lineJoin = 'round';
  if (W > 605 && t >= 8.5 && t < 47) {
    for (let d of [-1, 1]) {
      g.save();
      g.globalAlpha = .48;
      fir(d * (W * .38), 534, min(340, (W - 520) * .86), t);
      present(d * W * .38, 550, .9, d > 0 ? red : blue);
      g.restore()
    }
  }
  if (t < 8.5) throwScene(t);
  else if (t < 34.5) duel(t);
  else if (t < 47) help(t);
  else if (t < 57.5) mountain(t);
  else if (t < 67.5) station(t);
  else if (t < 78) gift(t);
  else dance(t);
  snowfall(t);
  garland(t);
  const cuts = [8.5, 15, 21.5, 28, 34.5, 47, 57.5, 67.5, 78];
  const cut = min(...cuts.map(x => abs(t - x)));
  nextShot = cuts.some(x => t < x && x - t < .44);
  terminal(t, cut);
  pen.clearRect(0, 0, words.width, words.height);
  let k = pulse(t, 80.8, 89.87, .88);
  if (k > 0) {
    pen.save();
    pen.globalAlpha = k;
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.fillStyle = cream;
    pen.shadowBlur = 14;
    pen.shadowColor = '#f84f23';
    pen.font = 'bold ' + min(35 * Y, words.width / 11) + 'px "PingFang SC","Microsoft YaHei",sans-serif';
    pen.fillText('老朋友，圣诞快乐！', words.width / 2, (103 - L * .64 + (1 - k) * 22) * Y);
    pen.restore()
  }
  document.querySelector('#bar').style.transform = 'scaleX(' + t / duration + ')'
}
