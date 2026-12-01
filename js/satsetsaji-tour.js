(() => {
  const tour = document.querySelector('.saji-tour');
  const controls = tour.querySelector('.tour-controls');
  const steps = [...controls.querySelectorAll('[aria-controls]')];
  const scenes = steps.map(step => document.getElementById(step.getAttribute('aria-controls')));
  const playButton = controls.querySelector('.tour-play');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 8000;
  let current = 0;
  let playing = !motion.matches;
  let visible = false;
  let remaining = duration;
  let started = 0;
  let timer;

  function syncPlayback() {
    if (timer !== undefined) {
      clearTimeout(timer);
      remaining = Math.max(0, remaining - (performance.now() - started));
      timer = undefined;
    }
    const running = playing && visible && !document.hidden;
    tour.classList.toggle('is-playing', running);
    tour.style.setProperty('--tour-elapsed', (remaining - duration) + 'ms');
    playButton.lastElementChild.textContent = playing ? 'Jeda alur' : 'Putar alur';
    playButton.firstElementChild.className = playing ? 'bx bx-pause' : 'bx bx-play';
    if (running) {
      started = performance.now();
      timer = setTimeout(() => {
        timer = undefined;
        show((current + 1) % steps.length);
      }, remaining);
    }
  }

  function show(index) {
    clearTimeout(timer);
    timer = undefined;
    current = index;
    remaining = duration;
    steps.forEach((step, i) => {
      scenes[i].hidden = i !== current;
      if (i === current) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    syncPlayback();
  }

  steps.forEach((step, i) => step.addEventListener('click', () => {
    playing = false;
    show(i);
  }));
  playButton.addEventListener('click', () => {
    playing = !playing;
    syncPlayback();
  });
  motion.addEventListener('change', () => {
    if (motion.matches) playing = false;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(tour.querySelector('.tour-window'));

  tour.style.setProperty('--tour-duration', duration + 'ms');
  controls.hidden = false;
  show(0);
})();
