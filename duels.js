'use strict';
// Each skirmish uses its own silhouettes, projectile paths and recoil.
function coil (x, y, t, k) {
  local(x, y);
  box('#41618d', -9, -57, 18, 57);
  for (let i = 0; i < 5; i++) oval(i % 2 ? aqua : snow, 0, -13 - i * 11, 23 - i * 2, 4);
  oval('#349aff', 0, -75, 18);
  oval(snow, 4, -78, 9);
  if (k < .31) {
    let a = [0, -76];
    for (let j = 1; j <= 12; j++) a.push(j * 22, -76 + 4 * j + random(j + floor(t * 17)) * 38 - 24);
    ln(blue, 10, ...a);
    ln(snow, 4, ...a)
  }
  end()
}

function tanks (t, u) {
  for (let d of [1, -1]) {
    const c = d > 0 ? red : aqua,
      f = (u + (d === 1 ? 0 : 1)) % 2;
    local(0, 0, 1, 0, d);
    if (d === 1) coil(-171, 25, t, f);
    else {
      box('#48759b', -178, -52, 37, 74);
      for (let j = 0; j < 4; j++) box('#8dcdff', -191 + j * 15, -70, 8, 66);
      ln(aqua, 7, -191, -37, -113, -56);
      oval(cream, -120, -54, 11)
    }
    const x = -107 + 20 * sin(t * 3) - 18 * pulse(f, .05, .41, .13);
    local(x, 48 + sin(t * 11) * 2);
    ln('#52617a', 37, -48, 14, 42, 14);
    for (let i = -2; i < 3; i++) {
      ring('#a6bdc2', i * 20, 13, 9, 4);
      oval(snow, i * 20 + 5 * cos(t * 9), 14 + 5 * sin(t * 9), 2.5)
    }
    poly(c, -66, 2, -42, -23, 34, -23, 63, 2);
    poly(c, -30, -24, -21, -48, 14, -48, 35, -24);
    ln(c, 10, 9, -38, 75, -41);
    ln(cream, 13, 76, -40, 83, -40);
    star(-5, -33, 11, snow);
    if (f < .25) star(87, -41, 24 * (1 - f / .25), gold, 7);
    end();
    if (f < .68) oval(gold, mix(x + 84, 106, f / .68), 9, 10, 6);
    burst(94, 16, (f - .68) / .65, 68, coral);
    end()
  }
}

function siege (t, u) {
  for (let d of [1, -1]) {
    local(0, 0, 1, 0, d);
    const c = d === 1 ? red : blue,
      f = (u + (d === 1 ? 0 : 1.26)) % 2.52;
    for (let j of [-1, 0, 1]) {
      const x = -155 + j * 35,
        h = j ? -5 : -47;
      box('#d79a52', x - 17, h, 36, 82 - h);
      for (let i = 0; i < 5; i++) box('#805137', x - 15, h + 13 + i * 14, 28, 3);
      box(ink, x - 5, h + 11, 10, 17);
      poly(c, x - 24, h + 2, x, h - 38, x + 24, h + 2);
      if (!j) {
        ln(snow, 4, x, h - 37, x, h - 65);
        poly(c, x, h - 65, x + 34, h - 58 + 5 * sin(t * 6), x, h - 46);
        oval(ink, x, 64, 14, 23)
      }
    }
    ln('#aa5527', 11, -109, 65, -37, 65);
    ln(gold, 7, -101, 62, -75, 8, -52, 62);
    for (let x of [-95, -49]) ring('#f7a946', x, 73, 11, 6);
    local(-75, 8, 1, mix(-1.28, .97, pulse(f, 0, 1.9, .45)));
    ln('#ffcc81', 8, 0, 23, 0, -58);
    box('#9b4a28', -12, 9, 24, 16);
    if (f < .35 || f > 2) oval(cream, 0, -61, 12);
    end();
    const a = (f - .34) / 1.31;
    if (a >= 0 && a < 1) {
      let x = -36 + a * 189,
        y = -33 - 88 * sin(a * PI);
      oval(coral, x, y, 13);
      oval(gold, x, y, 8)
    }
    burst(146, -32, (f - 1.65) / .81, 91, gold, 23);
    end()
  }
}

function cosmic (t, u) {
  oval('#573397', 8, -46, 53);
  oval('#180f38', 18, -56, 46);
  ln('#b473ed', 6, -59, -14, 73, -75);
  for (let i = 0; i < 4; i++) {
    const y = 44 * sin(t * 3 + i * 1.41) + i * 31 - 49;
    const x = -131 + 39 * sin(t * 2 + i);
    local(x, y, .76, .13 * cos(t * 5));
    poly('#5987ad', -51, -33, 19, -15, 49, 0, 16, 15, -51, 29, -29, 0);
    box(snow, -23, -10, 66, 21);
    box(blue, 2, -10, 18, 21);
    ln(aqua, 9, -34, 0, -67 + 10 * sin(t * 25), 0);
    end();
    const b = (t * 1.3 + i * .32) % 1;
    ln(aqua, 4, x + 21 + b * 200, y, x + 44 + b * 200, y);
    burst(99, y, b * 3 - 2, 28, gold, 6)
  }
  for (let i = 0; i < 8; i++) {
    let x = 119 + 49 * sin(t * 3.2 + i * 11),
      y = 23 * cos(t * 3 + i) - 77 + i * 21;
    local(x, y, .72, .24 * sin(t * 7 + i));
    const k = sin(t * 13 + i);
    for (let d of [-1, 1]) poly(pink, -12, 0, 18, 0, 40, d * (16 + 27 * k), 10, d * (11 + 24 * k));
    oval('#ba3781', 0, 0, 24, 12);
    oval(gold, -16, -2, 7);
    ln(coral, 4, -21, 0, -29, 9, -19, 7);
    end();
    oval(jade, x - 185 * ((t * .9 + i * .26) % 1), y, 6)
  }
}

function fantasy (t, u) {
  const a = (u % 1.65) / 1.65,
    f = pulse(a, .04, .81, .26);
  for (let d of [1, -1]) {
    local(d * (-132 + 48 * f), 39 - 20 * sin(f * PI), 1, 0, d);
    const orc = d === -1,
      c = orc ? '#7fd738' : '#86b4da';
    for (let v of [-1, 1]) ln('#5f5561', 23, 0, 6, v * 21, 43);
    oval(orc ? '#982527' : '#204cce', 0, -4, 40, 44);
    oval(c, 3, -60, 39, 39);
    if (orc) {
      poly(jade, -31, -77, -67, -88, -36, -52);
      poly('#a72d26', -30, -86, -42, -116, -17, -101, -10, -121, 21, -96, 28, -85);
      for (let x of [3, 29]) poly(snow, x - 6, -30, x - 1, -57, x + 5, -30);
      ln(ink, 7, 0, -69, 20, -62, 32, -68);
      oval(gold, 19, -57, 5)
    } else {
      poly(red, -17, -96, -39, -84, -65, -105, -14, -118, 6, -93);
      box(ink, -7, -69, 52, 10);
      for (let i = 0; i < 4; i++) box(ink, i * 9, -52, 4, 18);
      ln(snow, 6, -21, -70, -13, -86, 8, -91)
    }
    oval(c, -24, -8, 26);
    ring(gold, -24, -8, 22, 6);
    const angle = mix(-.43, 1.13, f);
    ln(c, 20, 7, -6, 37, -12);
    local(37, -12, 1, angle);
    ln(gold, 8, 0, 12, 0, -87);
    if (orc) {
      poly('#cfefff', -31, -108, 0, -86, 35, -111, 35, -54, 0, -71, -30, -54);
      ln(red, 5, 0, -110, 0, -68)
    } else {
      poly(snow, -9, -24, -9, -91, 0, -117, 9, -91, 9, -24);
      ln(aqua, 5, 0, -30, 0, -94);
      ln(gold, 9, -21, -26, 21, -26)
    }
    end();
    end()
  }
  burst(0, -18, (a - .215) * 1.8, 107, gold, 26)
}

function desk (t, u) {
  const d = min(W * .34, 181),
    f = (t * 1.47) % 2;
  for (let id of [0, 1]) {
    let s = id ? -1 : 1,
      hit = pulse((f + id) % 2, .01, .58, .21);
    const h = 7 * sin(t * 23 + id);
    ln('#3d517b', 19, -s * (d + 30), 475, -s * (d + 42), 559, -s * (d - 25), 559);
    actor(id, -s * d, 588, .75, t, {
      sit: true,
      duck: 26,
      lean: .19 - .39 * hit + .12 * sin(t * 7),
      tilt: -hit * .2,
      face: hit ? 'oh' : 'fight',
      arm: [76, h + 21 - hit * 50],
      far: [77, 11 - h],
      look: 3
    })
  }
  box('#316573', -110, 528, 220, 12);
  box('#008264', -11, 540, 22, 86);
  for (let d of [1, -1]) {
    local(0, 0, 1, 0, d);
    const c = d === 1 ? red : aqua;
    poly('#829aa8', 5, 438, 53, 425, 53, 503, 5, 496);
    box(c, 45, 429, 11, 72);
    box('#adb8be', 16, 497, 17, 26);
    box('#89949f', 8, 517, 32, 9);
    ln('#c5d5e0', 7, 61, 522, 103, 522);
    box(gold, 15, 470, 8, 6);
    end()
  }
}

function duel (t) {
  const i = floor((t - 8.5) / 6.5),
    u = t - 8.5 - i * 6.5;
  const z = min(1.25, W / 431);
  local(0, 210 + L * .41, z);
  [tanks, siege, cosmic, fantasy][i](t, u);
  for (let d of [-1, 1]) {
    const hp = 12 - floor((u + (d === 1 ? 0 : .86)) / 1.12) * (d === 1 ? 2 : 1.8);
    for (let j = 0; j < 12; j++) box(j < hp ? (d < 0 ? red : aqua) : '#20364e', d * (20 + j * 14) - 5, 107, 10, 9)
  }
  end();
  desk(t, u)
}
