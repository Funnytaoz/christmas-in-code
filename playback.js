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
    // Align the music after the first network buffer or a gesture to enable sound.
    if (Math.abs(score.currentTime - time) > .18) score.currentTime = time;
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
    const dt = max(0, now - last) / 1000;
    time = (time + dt) % duration;
    // Ease into the audio clock as playback starts, including across the loop boundary.
    if (music && !blocked && !score.paused && !score.seeking && score.readyState >= 3) {
      const delta = (score.currentTime - time + 1.5 * duration) % duration - .5 * duration;
      time = (duration + time + max(-dt * .12, min(dt * .12, delta * .1))) % duration;
    }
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
