'use strict';
(() => {
  const config = window.DRIVEDISTILL;
  if (!config) return;
  const $ = (selector) => document.querySelector(selector);
  const safeUrl = (value) => {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const parsed = new URL(value, document.baseURI);
      return ['https:', 'http:'].includes(parsed.protocol) ||
        (parsed.protocol === 'file:' && location.protocol === 'file:') ? value : '';
    } catch { return ''; }
  };

  const authors = $('#authors');
  authors.replaceChildren();
  config.authors.forEach((author) => {
    const url = safeUrl(author.url);
    const item = document.createElement(url ? 'a' : 'span');
    item.textContent = author.name;
    if (url) { item.href = url; item.target = '_blank'; item.rel = 'noopener'; }
    if (author.affiliation) {
      const affiliation = document.createElement('sup');
      affiliation.textContent = author.affiliation;
      item.append(affiliation);
    }
    authors.append(item);
  });
  const affiliations = $('#affiliations');
  affiliations.replaceChildren();
  config.affiliations.forEach((affiliation) => {
    const item = document.createElement('span');
    const id = document.createElement('sup');
    id.textContent = affiliation.id;
    item.append(id, ` ${affiliation.name}`);
    affiliations.append(item);
  });
  $('#metadata-notice').hidden = !config.metadataPending;

  const activateResource = (selector, url, status = '') => {
    const link = $(selector);
    if (!link) return;
    const validUrl = safeUrl(url);
    if (!validUrl) return;
    link.href = validUrl;
    link.target = '_blank';
    link.rel = 'noopener';
    link.removeAttribute('aria-disabled');
    const meta = link.querySelector('.button-meta');
    if (status && meta) meta.textContent = status;
    else meta?.remove();
  };
  activateResource('#code-link', config.codeUrl, config.codeStatus);

  const background = $('#background-video');
  const backgroundButton = $('#motion-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pausedByUser = false;
  let backgroundFailed = false;
  if (safeUrl(config.background.poster)) background.poster = config.background.poster;
  const bgSource = background.querySelector('source');
  const configuredSource = safeUrl(config.background.src);
  if (configuredSource && bgSource.getAttribute('src') !== configuredSource) {
    bgSource.src = configuredSource;
    background.load();
  }
  $('#background-label').textContent = config.background.illustrative ?
    'Illustrative night-driving loop' : 'Night-driving sequence';
  const updateMotionButton = () => {
    backgroundButton.textContent = background.paused ? 'Play background' : 'Pause background';
    backgroundButton.setAttribute('aria-pressed', String(background.paused));
  };
  const syncMotion = () => {
    if (backgroundFailed) return;
    if (pausedByUser || reducedMotion.matches || document.hidden) background.pause();
    else background.play().catch(updateMotionButton);
    updateMotionButton();
  };
  background.addEventListener('play', updateMotionButton);
  background.addEventListener('pause', updateMotionButton);
  const handleBackgroundError = () => {
    backgroundFailed = true;
    background.hidden = true;
    background.parentElement.style.background = `center / cover url("${background.poster.replaceAll('"', '%22')}")`;
    backgroundButton.hidden = true;
    $('#background-label').textContent = 'Night-driving preview';
  };
  background.addEventListener('error', handleBackgroundError);
  bgSource.addEventListener('error', handleBackgroundError);
  backgroundButton.addEventListener('click', () => {
    pausedByUser = !background.paused;
    // An explicit play request can override the initial reduced-motion preference.
    if (pausedByUser) background.pause();
    else background.play().catch(updateMotionButton);
    updateMotionButton();
  });
  reducedMotion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  syncMotion();

  // Briefly introduce the cover metrics; any reader interaction ends the tour.
  const startMetricsIntro = () => {
    const metrics = $('.hero-metrics');
    if (!metrics || reducedMotion.matches || document.hidden ||
        window.scrollY > 10 || (location.hash && location.hash !== '#home')) return;

    const listeners = new AbortController();
    let timer;
    let frame;
    const finish = () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      listeners.abort();
      metrics.classList.remove('metrics-intro-highlight');
      document.documentElement.classList.remove('metrics-intro-scrolling');
    };
    const options = { passive: true, signal: listeners.signal };
    ['wheel', 'touchstart', 'pointerdown', 'keydown', 'resize', 'pagehide'].forEach((event) => {
      window.addEventListener(event, finish, options);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) finish();
    }, options);
    reducedMotion.addEventListener('change', finish, options);

    const scrollToPosition = (target, complete) => {
      const from = window.scrollY;
      const started = performance.now();
      const step = (now) => {
        const progress = Math.min((now - started) / 900, 1);
        const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
        window.scrollTo(0, from + (target - from) * eased);
        if (progress < 1) frame = requestAnimationFrame(step);
        else complete();
      };
      frame = requestAnimationFrame(step);
    };

    timer = setTimeout(() => {
      // Respect restored scroll positions and links followed during the delay.
      if (window.scrollY > 10 || (location.hash && location.hash !== '#home')) {
        finish();
        return;
      }
      document.documentElement.classList.add('metrics-intro-scrolling');
      const bounds = metrics.getBoundingClientRect();
      const target = Math.max(0, window.scrollY + bounds.top + bounds.height / 2 - window.innerHeight / 2);
      scrollToPosition(target, () => {
        metrics.classList.add('metrics-intro-highlight');
        timer = setTimeout(() => {
          metrics.classList.remove('metrics-intro-highlight');
          scrollToPosition(0, finish);
        }, 2600);
      });
    }, 0);
  };
  startMetricsIntro();

  const grid = $('#video-grid');
  config.videos.forEach((video) => {
    const card = document.createElement('article');
    card.className = 'qualitative-panel';
    card.id = video.id;
    const heading = document.createElement('h3');
    heading.textContent = video.title;
    const headingId = `${video.id}-title`;
    heading.id = headingId;
    card.setAttribute('aria-labelledby', headingId);

    const player = document.createElement('video');
    player.className = 'qualitative-player';
    player.controls = true;
    player.autoplay = true;
    player.loop = true;
    player.muted = true;
    player.defaultMuted = true;
    player.setAttribute('muted', '');
    player.playsInline = true;
    player.preload = 'metadata';
    player.poster = safeUrl(video.poster);
    player.style.aspectRatio = video.aspectRatio;
    player.setAttribute('aria-label', video.title);
    const source = document.createElement('source');
    source.src = safeUrl(video.src);
    source.type = 'video/mp4';
    player.append(source);

    const onError = () => {
      if (card.querySelector('.video-error')) return;
      const error = document.createElement('p');
      error.className = 'video-error';
      error.textContent = 'This video is temporarily unavailable. Please try again later.';
      card.append(error);
    };
    player.addEventListener('error', onError);
    source.addEventListener('error', onError);
    card.append(heading, player);
    grid.append(card);
  });

  if (config.bibtex.trim()) {
    $('#citation-placeholder').hidden = true;
    $('#citation-code').hidden = false;
    $('#citation-code code').textContent = config.bibtex.trim();
    $('#copy-citation').hidden = false;
    $('#copy-citation').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(config.bibtex.trim());
        $('#copy-status').textContent = 'BibTeX copied.';
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents($('#citation-code'));
        selection.removeAllRanges();
        selection.addRange(range);
        $('#copy-status').textContent = 'Select and copy the highlighted BibTeX.';
      }
    });
  }
})();
