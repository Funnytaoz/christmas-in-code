'use strict';
// The same red parcel, turquoise bow and gold seal stay in view throughout the journey.
function parcel (x, y, size, angle = 0, open = 0) {
  local(x, y, size, angle);
  box(ink, -35, -24, 70, 53);
  box('#b21932', -32, -23, 64, 49);
  box('#fa2338', -31, -22, 56, 44);
  box(aqua, -6, -22, 12, 48);
  local(-43 * open, -21 - 30 * open, 1, -.77 * open);
  box(red, -36, -8, 72, 17);
  box(aqua, -36, 3, 72, 5);
  for (let d of [-1, 1]) ring(aqua, 10 * d, -14, 10, 5);
  end();
  star(0, 5, 14, gold);
  end()
}

function santa (t, x, y, size, dir, pose = {}) {
  const {
    sit = 0, reach = 0, wave = 0, step = 0, bow = 0
  } = pose;
  local(x, y, size, 0, dir);
  for (const d of [-1, 1]) {
    const foot = 14 * d + step * d * 13 * sin(t * 12) + sit * 12,
      heel = -8 - step * 10 * max(0, d * cos(t * 12));
    ln(ink, 20, d * 10, -39, foot, heel, foot + 10, heel);
    ln(red, 16, d * 10, -39, foot, heel - 12);
    ln('#2b2132', 14, foot, heel, foot + 10, heel);
    ln(snow, 4, foot - 5, heel + 5, foot + 15, heel + 5)
  }
  local(0, -29 + sit * 12 - abs(step * sin(t * 12)) * 3, 1, bow * .23);
  oval(ink, 0, -29, 42, 45);
  oval('#e4172e', 0, -30, 37, 42);
  ln(snow, 9, -29, -3, 0, 0, 31, -3);
  ln(ink, 12, -33, -20, 0, -18, 33, -21);
  box(gold, 6, -25, 15, 13);
  box(ink, 10, -22, 6, 6);
  // White beard, pointed stocking cap and pompom.
  oval(ink, 1, -88, 38, 38);
  oval(snow, 1, -80, 35, 34);
  oval(snow, 8, -63, 26, 27);
  oval('#ffb571', 7, -92, 27, 22);
  oval(ink, 3, -92, 3.8, 5);
  oval(ink, 24, -92, 3.8, 5);
  oval(coral, 15, -84, 8, 6);
  oval(snow, 3, -78, 13, 6);
  oval(snow, 22, -78, 13, 6);
  poly(red, -29, -103, -41, -123, -56, -103, -50, -131, -25, -151, 3, -148, 26, -129, 32, -104);
  ln(snow, 14, -33, -106, -10, -112, 22, -111, 33, -105);
  oval(snow, -55, -103 + sin(t * 5) * 3, 10);
  // Two mittens: the forward one follows the parcel.
  const lift = wave * (39 + sin(9 * t) * 9);
  let u = 35 + 22 * reach,
    v = -32 - 16 * reach;
  ln(ink, 22, 18, -48, u, v);
  ln(red, 16, 18, -48, u, v);
  oval(snow, u - 5, v, 10);
  oval('#13976a', u + 4, v - 1, 9);
  ln(red, 18, -22, -48, -41, -33 - lift * .45, -48, -22 - lift * 1.35);
  oval(snow, -48, -22 - lift * 1.35, 10);
  oval('#27be84', -50, -17 - lift * 1.67, 9);
  end();
  end()
}

function deer (t, flight) {
  const bounce = flight * 6 * sin(t * 10);
  for (let i of [-1, 1])
    for (let j of [-1, 1]) {
      const angle = flight * sin(t * 10 + i + j * 2);
      const x = i * 21 + j * 6;
      ln('#be662d', 6, x, -37 + bounce, x + 8 * angle, -21, x + 13 * angle + j * 4, -5 - abs(angle) * 8);
      ln('#ffe8bc', 5, x + 13 * angle + j * 4, -5 - abs(angle) * 8, x + 13 * angle + j * 4 + 5, -5 - abs(angle) * 8)
    }
  local(0, bounce);
  oval('#d7853d', 0, -46, 35, 18);
  oval('#ffda91', 0, -36, 22, 6);
  ln('#dc8a47', 20, 21, -45, 35, -76);
  ln(cream, 8, -29, -49, -39, -58);
  oval('#e5a056', 39, -78, 18, 16);
  oval('#f5bf85', 51, -74, 15, 9);
  oval(ink, 44, -83, 3.8);
  oval(red, 64, -76, 6);
  ln(red, 7, 23, -68, 37, -61);
  oval(gold, 35, -59, 5);
  for (let d of [-1, 1]) {
    ln('#ffcc7b', 4, 35, -90, 26 + d * 6, -102, 25 + d * 12, -117);
    ln('#ffcc7b', 4, 25 + d * 8, -106, 12 + d * 6, -109, 8 + d * 7, -116)
  }
  end()
}

function sleigh (t, x, y, s, dir, flight, angle, riding, loaded) {
  local(x, y, s, angle, dir);
  if (flight > 0)
    for (let j = 0; j < 20; j++) {
      const p = (j / 20 + t * .65) % 1;
      star(-74 - 158 * p, -26 + 13 * cos(3 * p + j) + 13 * p, 6 * (1 - p) + 1, j % 2 ? gold : cream, 4)
    }
  ln(gold, 3, 43, -55, 90, -43, 158, -66);
  local(135, 0, .98);
  deer(t, flight);
  end();
  for (const d of [-1, 1]) ln(gold, 7, d * 32, -24, d * 40, -4);
  ln('#ffdc72', 6, -76, -4, 52, -4, 71, -7, 79, -17, 73, -25);
  if (riding) santa(t, 0, -22, 1, 1, {
    sit: 1,
    reach: .7
  });
  if (loaded) parcel(-55, -81, .76);
  poly('#b01232', -86, -76, -49, -56, 31, -54, 65, -68, 55, -32, 41, -17, -61, -17);
  poly(red, -78, -66, -44, -49, 34, -47, 59, -61, 41, -28, -55, -28);
  ln(gold, 6, -84, -76, -49, -55, 29, -54, 64, -68);
  star(-14, -38, 15, cream);
  end()
}

function dispatch (t) {
  glade(t);
  const wait = e(t, 67.5, 70.13),
    pass = e(t, 70.2, 72.25),
    go = e(t, 73.22, 77.63);
  const x = mix(-W * .5 - 194, 9, wait) + (W * .5 + 140) * go;
  const y = 290 - 73 * (1 - wait) - 190 * go + 6 * sin(3 * t);
  const tilt = -.21 * sin(go * PI),
    size = .89;
  const px = -min(137, W * .26);
  const wave = pulse(t, 72.5, 77.87, .42);
  actor(0, px, 570, .78, t, {
    lean: .12 * (1 - pass),
    arm: [65, 12 - 82 * pass + 22 * wave * sin(t * 9)],
    far: [60, 14],
    face: t > 72 ? 'joy' : ''
  });
  sleigh(t, x, y, size, 1, 1, tilt, true, t >= 72.25);
  if (t < 72.25) {
    const u = mix(px + 57, x - 55 * size, pass),
      v = mix(461, y - 81 * size, pass) - 33 * sin(pass * PI);
    parcel(u, v, mix(.92, .76 * size, pass), sin(pass * PI) * .21);
    for (let i = 0; i < 8; i++) {
      let k = pass - i * .035;
      if (k > 0) star(mix(px + 57, x - 55 * size, k), mix(461, y - 81 * size, k) - 33 * sin(k * PI), 6 - i * .65, gold, 4)
    }
  }
  burst(x - 45, y - 55, (t - 72.18) / .77, 55, gold, 12)
}

function arrival (t, bottom, size) {
  const enter = e(t, 78.38, 82.88),
    down = e(t, 80.34, 85.46),
    land = e(t, 84.8, 85.83);
  const height = min(1.05, size),
    ss = .66 * height;
  const ground = min(B - 41, bottom + max(84 * height, (B - bottom) * .56));
  const park = -59 * height;
  const left = min(280, W * .5 - 136 * height - 20);
  const x = mix(W * .5 + 155, -left, enter) + (park + left) * down;
  const y = mix(L + max(151, H * .186), ground, down) + sin(t * 3) * 6 * (1 - land);
  const flight = 1 - land;
  const jump = e(t, 85.65, 87.05),
    walk = e(t, 86.9, 89.02);
  const father = mix(park, -6 * height, jump) + 26 * height * walk;
  const receiver = 104 * height + 24 * height * (1 - e(t, 86, 89));
  const give = e(t, 89, 90.88),
    unwrap = e(t, 91.46, 92.63);
  // A bank of blue snow separates the figures from the evergreen.
  const floorY = bottom - 13 * height;
  box(gradient(floorY - 65, ground, '#00112800', '#06182cbd', '#0d2f49'), -W * .5, floorY - 65, W, ground - floorY + 66);
  for (let i of [park, receiver, father]) oval('#071426', i, ground, 34 * height, 5);
  const wave = pulse(t, 79.7, 85.5, .4);
  actor(1, receiver, ground, .359 * height, t, {
    tilt: -.18 * flight + .21 * give,
    lean: .13 * give,
    arm: [72, 32 - 85 * wave + 19 * wave * sin(t * 8) - 27 * give],
    far: [48, 47 - 42 * give],
    run: .34 * sin(walk * PI),
    face: give > .5 ? 'joy' : ''
  });
  const angle = -.23 * sin(down * PI);
  sleigh(t, x, y, ss, -1, flight, angle, jump === 0, jump === 0);
  for (let j = 0; j < 20; j++) {
    const p = clamp((t - 85.12 - j * .018) / .9);
    if (p > 0 && p < 1) oval(snow, park + (-1) ** j * (30 + random(j) * 87 * p), ground - 3 - sin(p * PI) * random(j + 15) * 28, 4 * (1 - p))
  }
  if (jump > 0) {
    const base = ground - 16 * (1 - jump) - 34 * sin(PI * jump);
    const stretch = pulse(t, 88.8, 91.4, .51);
    santa(t, father, base, mix(ss, .75 * height, jump), jump < .26 ? -1 : 1, {
      step: sin(walk * PI),
      reach: stretch,
      bow: stretch,
      wave: pulse(t, 92.24, 95.82, .5)
    });
    const u = mix(park + 55 * ss, father + 31 * height, jump);
    const giftX = mix(u, receiver - 27 * height, give),
      giftY = base - height * (44 + 14 * stretch + 4 * give);
    parcel(giftX, giftY, height * .54, 0, unwrap);
    if (unwrap > 0) {
      const h = giftY - unwrap * 86;
      local(giftX, h, unwrap * .69 * height);
      oval(red, -12, 0, 15);
      oval(red, 12, 0, 15);
      poly(red, -27, 0, 27, 0, 0, 30);
      end()
    }
    burst(giftX, ground - 106, (t - 92.37) / 1.22, 72, gold, 13)
  }
}
