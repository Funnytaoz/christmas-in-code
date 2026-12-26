'use strict';
// Local origin on the snow between the boots. All gestures use the same articulated rig.
function joint (x, y, u, v, r, bend) {
  const dx = u - x,
    dy = v - y,
    len = max(1, hypot(dx, dy));
  const lift = sqrt(max(0, r * r - len * len / 4)) * bend;
  return [(x + u) * .5 - dy * lift / len, (y + v) * .5 + dx * lift / len]
}

function head (id, t, face, hat, turn) {
  const skin = id ? '#ffd3a0' : '#ffb16b',
    hair = id ? '#11192f' : '#15253e';
  oval(ink, 0, -3, 67, 70);
  oval(hair, 0, -6, 57, 59);
  oval(skin, 5, 4, 50, 53);
  if (!id) poly(skin, -31, 30, 51, 13, 43, 42, 18, 59, -9, 55);
  oval(skin, -43, 12, 13, 16);
  oval(coral, -44, 13, 6, 8);
  oval(skin, 52, 18, 9, 6);
  if (id) {
    // Rounded fringe.
    poly(hair, -56, -11, -38, -49, 5, -69, 47, -50, 56, -17, 50, -7, 31, -22, 27, -4, 12, -27, 4, -9, -8, -20, -26, 1, -29, -7, -37, 12, -43, -4);
    ln('#535069', 6, -43, -20, -21, -40, 4, -42);
  } else {
    // Swept side part and straight brows.
    poly(hair, -53, -6, -55, -43, -31, -54, 8, -66, 41, -56, 53, -34, 51, -19, 20, -38, -4, -27, -29, -19, -36, 10);
    ln('#465670', 6, -44, -21, -20, -37, 5, -45)
  }
  const blink = (t + id * 1.6) % 3.9 < .14 || face === 'joy';
  for (let i of [-1, 1]) {
    const x = 14 + i * 22 + turn;
    ln(ink, id ? 5 : 7, x - 10, -10 - (face === 'fight' ? i * 5 : 0), x + 8, -10 + (face === 'fight' ? i * 5 : 0));
    if (blink) ln(ink, 5, x - 8, 12, x, 6, x + 7, 11);
    else {
      oval(ink, x + 2, 11, 7.3, face === 'oh' ? 14 : 11);
      oval(snow, x + 4, 7, 3.8)
    }
  }
  oval('#fa7556', -18, 24, 10, 5);
  if (face === 'oh') oval(ink, 22, 35, 9, 11);
  else if (face === 'joy') {
    oval('#9d1c30', 19, 35, 14, 10);
    box(snow, 7, 27, 24, 5)
  } else if (face === 'sad') ln(ink, 5, 10, 38, 21, 32, 31, 37);
  else ln(ink, 5, 7, 32, 19, 37, 32, 30);
  if (hat) {
    const c = id ? '#039975' : red;
    poly(c, -55, -36, -78, -34, -48, -87, -17, -100, 24, -86, 51, -43);
    ln(c, 22, -31, -81, -69, -63, -84, -28 + 7 * sin(t * 5));
    ln(snow, 19, -52, -39, -9, -51, 24, -49, 47, -39);
    oval(snow, -85, -27 + 7 * sin(t * 5), 15)
  }
}

function actor (id, x, y, s, t, opt = {}) {
  const {
    dir = id ? -1 : 1, lean = 0, tilt = 0, run = 0, phase = t * 10, duck = 0, arm = [34, 62], far = [-19, 64], face = '', hat = true, sit = false, bag = false, look = 0
  } = opt;
  const c = id ? '#1758da' : '#429bff',
    trim = id ? jade : red;
  const b = sin(phase),
    hip = -80 + duck + abs(b) * 6 * run + 2 * sin(t * 4 + id);
  local(x, y, s, 0, dir);
  for (let d of [-1, 1]) {
    const u = sit ? 44 + d * 13 : d * (19 + 30 * run * b),
      v = sit ? -5 : -9 - run * max(0, d * cos(phase)) * 31;
    const [a, k] = joint(d * 12, hip, u, v, 38, -1);
    ln(ink, 33, d * 12, hip, a, k, u, v);
    ln(c, 25, d * 12, hip, a, k, u, v);
    ln(snow, 5, d * 12 - 5, hip, a - 5, k, u - 6, v);
    ln(ink, 22, u, v, u + 16, v);
    ln(snow, 13, u, v, u + 16, v);
  }
  local(0, hip, 1, lean);
  const sleeve = (pose, back) => {
    let [u, v] = pose, j = back ? 12 : -12, k = -53;
    const [a, z] = joint(j, k, u, k + v, 41, back ? -1 : 1);
    ln(ink, 32, j, k, a, z, u, k + v);
    ln(back ? c : snow, 23, j, k, a, z, u, k + v);
    ln(back ? snow : c, 7, j - 5, k, a - 5, z, u - 5, k + v);
    oval(ink, u, k + v, 16);
    oval('#ffbe7b', u, k + v, 12)
  };
  sleeve(far, true);
  if (bag) {
    ln('#ae431c', 36, -39, -54, -44, -12);
    ln(gold, 7, -46, -38, -46, -25)
  }
  path([-26, -65, 24, -65, 36, 6, -34, 6], snow, 7);
  poly(c, -29, -54, 0, -28, 28, -54, 30, -38, 0, -14, -32, -39);
  box(c, -34, -2, 68, 9);
  ln('#4b72a9', 4, 0, -31, 0, 0);
  if (bag) ln('#713d2d', 8, -16, -64, -13, -23, -17, 1);
  ln(trim, 15, -18, -58, -54, -49 + 9 * sin(t * 6), -77, -53 + 11 * sin(t * 6.4));
  local(1, -123, 1, tilt);
  head(id, t, face, hat, look);
  end();
  ln(trim, 17, -28, -68, 0, -62, 26, -67);
  sleeve(arm, false);
  end();
  end()
}

function throwScene (t) {
  glade(t);
  fir(0, 473, 378 - L * .48, t);
  for (let d of [-1, 1]) {
    present(d * 68, 503, .97, d > 0 ? red : blue);
    present(d * 124, 505, .72)
  }
  shade();
  const dist = min(W * .255, 211),
    f = e(t, -.28, 1.65);
  for (let id of [0, 1]) {
    const shot = id ? 4.7 : 2.1,
      d = id ? -1 : 1;
    let wind = pulse(t, shot - .78, shot + .27, .35),
      send = pulse(t, shot + .01, shot + 1.23, .25);
    let dodge = id ? pulse(t, 2.63, 4.16, .41) : 0,
      hit = !id ? pulse(t, 5.55, 6.6, .19) : 0;
    let hop = pulse(t, 6.68, 8.35, .32);
    let x = -d * (dist + (1 - f) * min(80, W * .042)),
      y = 579 - abs(sin(t * 6)) * hop * 39;
    const run = 1 - f,
      b = sin(t * 11);
    let arm = [mix(32, -67, wind) + 52 * send + run * b * 33, mix(56, -47, wind) - 70 * send - hop * 119];
    actor(id, x, y, .91, t, {
      run,
      phase: t * 11,
      duck: dodge * 57,
      lean: dodge * .49 + run * .26 - wind * .25 + send * .22 - hit * .5,
      tilt: -hit * .31,
      arm,
      far: [17 + send * 35, 54 - hop * 118],
      face: hit ? 'oh' : hop ? 'joy' : wind ? 'fight' : ''
    });
    if (wind > .44 && !send) oval(snow, x - d * 76, y - 174, 16);
    let u = (t - shot - .19) / .85;
    if (u >= 0 && u < 1) oval(snow, d * mix(-dist + 63, dist - 27, u), y - 159 - 77 * sin(u * PI), 18);
    if (!id && hit) burst(x + 26, 396, (t - 5.7) / .8, 96, snow, 24)
  }
}

function dance (t) {
  glade(t);
  fir(0, 488, 312, t);
  for (let d of [-1, 1]) present(d * 109, 500, .86, d > 0 ? red : aqua);
  for (let i = 0; i < 6; i++) burst((i % 2 ? 1 : -1) * min(254, W * .36), 180 + 40 * sin(i * 3), ((t - 78 + i * 1.1) % 6) / 1.66, 119, [gold, jade, pink][i % 3]);
  shade();
  const w = sin((t - 79) * 5.75),
    h = abs(w),
    f = e(t, 78, 79.8);
  for (let id of [0, 1]) {
    const d = id ? -1 : 1;
    let meet = pulse(t, 80.1, 81.7, .6) + pulse(t, 85.57, 87.32, .6);
    let x = -d * mix(min(W * .23, 161) + (1 - f) * 200, 74, meet) + w * (1 - meet) * 13;
    actor(id, x, 574 - h * 34, .94, t, {
      run: .61,
      phase: t * 5.75,
      duck: 14 * (1 - h),
      lean: w * d * .22 * (1 - meet),
      tilt: -w * d * .35,
      arm: [mix(52, 79, meet), mix(w * 65, -38, meet)],
      far: [-62, -w * 62],
      face: 'joy'
    });
    if (meet > .93) star(0, 389, 27, gold)
  }
}
