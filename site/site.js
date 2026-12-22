'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const title = color => color === 'orange' ? 'Orange' : 'Blue';
const other = color => color === 'orange' ? 'blue' : 'orange';
const icon = (button, name) => $('use', button).setAttribute('href', '#' + name);
const select = (group, selected) => all(group + ' button').forEach(button => {
  button.setAttribute('aria-pressed', String(button === selected));
});
const time = seconds => '0:' + String(Math.floor(seconds)).padStart(2, '0');
const audio = $('#audio');
const screenFilm = $('#screen');
const player = $('#player');
const ambient = $('.ambient');
const glow = $('#glow');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let motion = !reduced.matches;
let visible = true;

function ambientState() {
  const running = motion && visible && !player.open && !document.hidden;
  if (running) {
    if (!glow.hasAttribute('src')) glow.src = '/assets/loop.mp4';
    glow.muted = true;
    glow.play().catch(error => {
      if (error.name === 'NotAllowedError') {
        motion = false;
        ambientState();
      }
    });
  } else glow.pause();
  icon(ambient, motion ? 'pause' : 'play');
  ambient.setAttribute('aria-label', (motion ? 'Pause' : 'Play') + ' background animation');
}
ambient.onclick = () => { motion = !motion; ambientState(); };
reduced.addEventListener('change', () => { motion = !reduced.matches; ambientState(); });
new IntersectionObserver(entries => {
  visible = entries[0].isIntersecting;
  ambientState();
}).observe(glow);
document.addEventListener('visibilitychange', ambientState);
ambientState();

// Each vertical bar represents a short window of the actual stereo master.
const audioButton = $('.audio-play');
const rail = $('.scrub input');
const canvas = $('.scrub canvas');
const ctx = canvas.getContext('2d');
const elapsed = $('.clock time');
let track = 'orange';
let raf = 0;
function waveform() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const ratio = Math.min(3, devicePixelRatio || 1);
  if (!w || !h) return;
  if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const position = Math.min(1, audio.currentTime / 24);
  const data = peaks[track];
  const count = Math.min(data.length, Math.max(12, Math.floor(w / 4.6)));
  const gap = w / count;
  const highlight = track === 'orange' ? '#ff582b' : '#6696ff';
  ctx.lineWidth = Math.min(gap * 0.49, 3.6);
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const center = gap * (i + 0.5);
    const amp = data[Math.floor(i * data.length / count)] / 100;
    const half = Math.max(.85, amp * (h / 2 - 3));
    ctx.strokeStyle = i / count <= position ? highlight : '#676661';
    ctx.beginPath();
    ctx.moveTo(center, h / 2 - half);
    ctx.lineTo(center, h / 2 + half);
    ctx.stroke();
  }
  elapsed.textContent = time(audio.currentTime);
  rail.value = String(position * 24);
  rail.setAttribute('aria-valuetext', Math.floor(position * 24) + ' seconds of 24');
}
function animate() {
  waveform();
  if (!audio.paused && !reduced.matches) raf = requestAnimationFrame(animate);
}
function audioState() {
  cancelAnimationFrame(raf);
  const playing = !audio.paused;
  icon(audioButton, playing ? 'pause' : 'play');
  audioButton.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + title(track) + ' score');
  animate();
}
function playScore() {
  $('#audio-error').textContent = '';
  audio.play().catch(err => {
    if (err.name !== 'AbortError') {
      $('#audio-error').textContent = 'Could not load the score.';
      $('#track-name').textContent = 'Try again';
    }
  });
}
audioButton.onclick = () => {
  $('#track-name').textContent = title(track);
  if (audio.paused) playScore();
  else audio.pause();
};
audio.onplay = audio.onpause = audio.onended = audioState;
audio.ontimeupdate = () => { if (audio.paused || reduced.matches) waveform(); };
rail.addEventListener('input', () => {
  const seek = Number(rail.value);
  if (!audio.readyState) audio.preload = 'auto';
  audio.currentTime = seek;
  waveform();
});
new ResizeObserver(waveform).observe(canvas);
all('.transport button').forEach(button => {
  button.onclick = () => {
    const wasPlaying = !audio.paused;
    audio.pause();
    track = other(track);
    document.body.dataset.track = track;
    $('#tempo').textContent = track === 'blue' ? '160 BPM' : '150 BPM';
    $('#watch-label').textContent = 'Play ' + title(track);
    $('.score-art img').src = '/assets/' + track + '.jpg?v=31';
    all('[data-play]').forEach(control => {
      control.dataset.play = track;
      control.setAttribute('aria-label', 'Play the extended ' + title(track) + ' film');
    });
    $('#track-name').textContent = title(track);
    audio.src = '/films/' + track + '.m4a?v=31';
    audioState();
    if (wasPlaying) playScore();
  };
});
audioState();

// The gallery and the viewer can switch cuts independently.
let cut = 'extended';
let current;
function updateGallery(button) {
  cut = button.dataset.cut;
  select('#cuts', button);
  for (const card of all('.movie')) {
    const color = card.dataset.film;
    $('img', card).src = '/assets/' + color + (cut === 'short' ? '-short' : '') + '.jpg?v=31';
    $('time', card).textContent = cut === 'extended' ? '0:24' : color === 'orange' ? '0:07' : '0:08';
    card.setAttribute('aria-label', 'Play ' + title(color) + ' / ' + cut + ' cut');
  }
}
all('#cuts button').forEach(button => button.onclick = () => updateGallery(button));
function watch(color, version) {
  audio.pause();
  const extended = version === 'extended';
  current = { color, version };
  $('#film-title').textContent = title(color) + ' / ' + (extended ? 'Extended' : 'Short');
  $('#alternate').textContent = extended ? 'Watch short cut' : 'Watch extended cut';
  $('#another').firstChild.textContent = 'Play ' + title(other(color)) + ' ';
  $('#play-error').hidden = true;
  if (!player.open) player.showModal();
  ambientState();
  screenFilm.poster = '/assets/' + color + (extended ? '' : '-short') + '.jpg?v=31';
  screenFilm.src = '/films/' + color + (extended ? '-extended' : '') + '.mp4?v=31';
  screenFilm.play().catch(err => {
    if (err.name === 'NotSupportedError') {
      const fallback = $('#play-error');
      const link = document.createElement('a');
      link.textContent = 'Open the MP4';
      link.href = screenFilm.src;
      fallback.replaceChildren(link);
      fallback.hidden = false;
    }
  });
}
all('[data-play]').forEach(button => button.onclick = () => watch(button.dataset.play, 'extended'));
all('.movie').forEach(button => button.onclick = () => watch(button.dataset.film, cut));
$('#alternate').onclick = () => watch(current.color, current.version === 'extended' ? 'short' : 'extended');
$('#another').onclick = () => watch(other(current.color), current.version);
$('.close').onclick = () => player.close();
player.addEventListener('click', event => {
  if (event.target !== player) return;
  const rect = player.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) player.close();
});
player.addEventListener('close', () => {
  screenFilm.pause();
  screenFilm.removeAttribute('src');
  screenFilm.load();
  ambientState();
});

const code = $('#commands');
const codex = code.textContent;
all('#agents button').forEach(button => button.onclick = () => {
  select('#agents', button);
  const useCodex = button.dataset.agent === 'codex';
  code.textContent = useCodex ? codex : 'claude plugin marketplace add rookasrudzianskas/boring-video#plugin\nclaude plugin install boring-video@boring-video';
  const invocation = document.createElement('code');
  invocation.textContent = useCodex ? '$boring-video-studio' : '/boring-video:boring-video-studio';
  $('#instructions').replaceChildren(
    useCodex ? 'Run both lines in a terminal with the Codex CLI. Open a new session and ask for ' : 'Run both lines in a terminal with Claude Code. Start a new session and type ',
    invocation, useCodex ? '.' : ' followed by your brief.'
  );
});
all('.copy').forEach(button => {
  const label = $('span', button);
  const initial = label.textContent;
  if (button.dataset.copy === 'commands') {
    all('#agents button').forEach(agent => agent.addEventListener('click', () => {
      label.textContent = initial;
      icon(button, 'copy');
    }));
  }
  let timeout;
  button.onclick = async () => {
    const content = document.getElementById(button.dataset.copy);
    clearTimeout(timeout);
    try {
      await navigator.clipboard.writeText(content.textContent.trim());
      label.textContent = 'Copied';
      icon(button, 'check');
      $('#notice').textContent = initial + ' — copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(content);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = 'Text selected';
      $('#notice').textContent = 'Press Command C or Control C to copy the selection.';
    }
    timeout = setTimeout(() => {
      label.textContent = initial;
      icon(button, 'copy');
      $('#notice').textContent = '';
    }, 1900);
  };
});
