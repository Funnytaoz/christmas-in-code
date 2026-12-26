'use strict';
// An evergreen, with eight strings of lights lighting up as the sleigh arrives.
const candles = [];

function card (t) {
  candles.length = 0;
  const elapsed = t - 78.25;
  const size = min((H - 202) / 474, W / 359, 1.31);
  const y0 = H * .496 + L + 18;
  const bottom = y0 + 202 * size;
  const top = y0 - 159 * size;
  const beat = elapsed * 4;
  for (let side of [-1, 1]) {
    for (let i = 0; i < ceilCount(); i++) {
      const x = (230 + i * 109) * side;
      g.save();
      g.globalAlpha = .46;
      fir(x, bottom, 104 + random(i) * 146, t, false);
      g.restore()
    }
  }
  for (let x = -W / 2; x < W / 2; x += 4) {
    const y = bottom + cos(x * .021) * 8 + cos(x * .032 + 1) * 4;
    box(gradient(y, B, '#477b86', '#193749', '#081527'), x, y, 5, B - y);
    box('#c3f5f2', x, y, 5, 4)
  }
  local(0, bottom, size);
  box('#b45730', -13, -58, 26, 58);
  for (let i = 7; i >= 0; i--) {
    const w = 33 + 16 * i,
      b = -302 + i * 38;
    for (let j = 0; j < 3; j++) {
      let shape = [0, b - 65 - i * 5];
      for (let p = 0; p <= 56; p++) {
        let f = 1 - p / 28,
          v = Math.abs(f);
        shape.push(f * w * (1 - j * .07), b + 19 - 23 * v - j * 12 + sin(p * 3.1 + i) * 3 + (p % 4 === 0 ? 6 : 0))
      }
      path(shape, ['#005345', '#039658', '#11b36b'][j]);
    }
    for (let r = 0; r < 12; r++) {
      const x = (r / 11 - .5) * w * 1.72;
      ln('#45dc87', 3, x, b - 17 - abs(x / w) * 18, x + x * .094, b - 7 - abs(x / w) * 18)
    }
    let curve = [];
    for (let j = -10; j <= 10; j++) {
      let u = j / 10;
      curve.push(u * w * .87, b - 12 - u * u * 18 + 10 * sin(3 * u + i * 2))
    }
    path(curve, null, 4, '#ffb234', false);
    for (let j = 0; j < 11; j++) {
      const x = curve[j * 4],
        y = curve[j * 4 + 1];
      const lit = e(beat, (7 - i) * 1.78 + j * .095, (7 - i) * 1.78 + j * .095 + .56);
      const p = .5 + .5 * cos(beat * PI + j + i);
      oval(lit > .5 ? cream : '#b69437', x, y, 3.8 + lit * (2.5 + p));
      if (lit > 0 && j % 2 === 0) candles.push([x * size, bottom + y * size, lit * (.35 + .65 * p), 10 * size]);
      if (lit && p > .96) star(x, y, 11, snow, 4, .28)
    }
    for (let j = 0; j <= i; j++) {
      const u = (j - i * .5) / (i + 1) * 1.64,
        x = u * w,
        y = b - 33 - 14 * abs(u) + sin(i * 4 + j * 9) * 7;
      const shade = [red, gold, '#e81a38', '#f56b36', '#dd1445'][floor(random(i * 8 + j) * 5)];
      box(gold, x - 3, y - 13, 6, 6);
      oval('#881730', x, y + 1, 11);
      oval(shade, x - 1, y - 1, 10);
      oval(cream, x - 4, y - 5, 3)
    }
  }
  for (let [x, y, a] of [
      [-45, -226, -.34],
      [65, -147, .24],
      [-72, -80, .2],
      [19, -48, -.23]
    ]) {
    local(x, y, 1, a);
    for (let d of [-1, 1]) {
      poly('#df1231', 0, 0, d * 19, 28, d * 5, 23, 0, 31);
      poly(red, 0, 0, d * 23, -15, d * 24, 9);
    }
    oval(gold, 0, 0, 6);
    end()
  }
  const k = e(elapsed, 3.55, 4.14);
  star(0, -362, 38, '#b57c22', 5, .47);
  if (k > 0) {
    star(0, -362, 38 + 8 * k, gold, 5, .47);
    star(0, -362, 28 + 5 * cos(beat * PI / 4), cream, 5, .45);
    star(0, -362, 15, snow, 4);
    candles.push([0, bottom - 362 * size, k * (.8 + .16 * cos(beat * PI / 4)), 50 * size]);
  }
  present(-97, -5, .76, '#b22328');
  present(118, -4, .66, '#af2045');
  end();
  arrival(t, bottom, size);
  for (let side of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      let r = random(23 + i),
        x = (.21 * W + .25 * W * r) * side;
      let y = top + (bottom - top) * random(i + 32);
      if (abs(x) < size * 152 + 6) continue;
      star(x, y, 4 + 10 * (.5 + .5 * cos(t * 2 + i * 11)), i % 2 ? gold : cream, 4, .26)
    }
  }
}

function goldFrame (t) {
  const w = words.width,
    h = words.height;
  const edge = min(w, h) * .029,
    unit = min(w, h) / 420;
  const k = e(t, 78, 79.18) * e(t, 96, 95.3);
  pen.save();
  pen.globalCompositeOperation = "lighter";
  for (const [x, y, a, r] of candles) {
    const u = w * .5 + x * X,
      v = (y - L) * Y;
    const glow = pen.createRadialGradient(u, v, 0, u, v, r * Y);
    glow.addColorStop(0, '#ffec92');
    glow.addColorStop(.24, '#ffb8358a');
    glow.addColorStop(1, '#ff962400');
    pen.globalAlpha = k * a;
    pen.fillStyle = glow;
    pen.fillRect(u - r * Y, v - r * Y, 2 * r * Y, 2 * r * Y);
  }
  pen.globalCompositeOperation = "source-over";
  pen.globalAlpha = k;
  const sheen = pen.createLinearGradient(0, 0, w, h);
  for (let [u, c] of [
      [0, '#bc813a'],
      [.26, '#ffdd8a'],
      [.58, '#b07431'],
      [.85, '#ffeb9e'],
      [1, '#b17438']
    ]) sheen.addColorStop(u, c);
  pen.lineWidth = max(1, unit * 1.13);
  pen.strokeStyle = sheen;
  pen.strokeRect(edge, edge, w - 2 * edge, h - 2 * edge);
  pen.lineWidth = max(.6, .4 * unit);
  const s = edge + unit * 4;
  pen.strokeRect(s, s, w - 2 * s, h - 2 * s);
  for (let i of [0, 1])
    for (let j of [0, 1]) {
      pen.save();
      pen.translate(i ? w - edge : edge, j ? h - edge : edge);
      pen.scale(i ? -unit : unit, j ? -unit : unit);
      for (let d of [1, -1]) {
        pen.save();
        if (d < 0) pen.transform(0, 1, 1, 0, 0, 0);
        for (let q = 0; q < 7; q++) {
          pen.beginPath();
          pen.moveTo(q * 6, 1);
          pen.lineTo(13 + q * 6, -5 + q * .5);
          pen.lineTo(4 + q * 6, 1);
          pen.lineTo(18 + q * 6, 10 - q * .6);
          pen.closePath();
          pen.fillStyle = q % 2 ? '#30875e' : '#116555';
          pen.fill()
        }
        pen.beginPath();
        pen.moveTo(2, 2);
        pen.lineTo(50, 2);
        pen.lineTo(61, 1);
        pen.lineWidth = 1;
        pen.strokeStyle = '#ffcb73';
        pen.stroke();
        pen.restore()
      }
      for (let [a, b] of [
          [1, 2],
          [9, 4],
          [4, 10]
        ]) {
        pen.fillStyle = '#ed2438';
        pen.beginPath();
        pen.arc(a, b, 4, 0, T);
        pen.fill();
        pen.fillStyle = '#ffa36d';
        pen.fillRect(a - 2, b - 2, 1.7, 1.7)
      }
      pen.restore()
    }
  const a = pulse(t, 84.9, 95.9, 1.2);
  if (a <= 0) { pen.restore(); return }
  const y = h * .135,
    size = min(w * .08, 43 * Y);
  pen.globalAlpha = k * a;
  pen.fillStyle = '#ffe2a3';
  pen.shadowBlur = 10 * unit;
  pen.shadowColor = '#efa93d99';
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.font = 'bold ' + size + 'px "Songti SC","STSong","Noto Serif CJK SC",serif';
  pen.fillText('老朋友，圣诞快乐！', w / 2 + size * .24, y + (1 - a) * .3 * size);
  pen.restore()
}
