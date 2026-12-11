(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const loader = document.createElement('div');

  loader.className = 'project-loader';
  loader.setAttribute('aria-hidden', 'true');
  loader.innerHTML = `
    <div class="project-loader-inner">
      <div class="project-loader-bars"><i></i><i></i><i></i></div>
      <small>LOADING PROJECTS</small>
    </div>
  `;

  document.body.append(loader);

  let isNavigating = false;

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-project-transition]');

    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      reducedMotion.matches
    ) {
      return;
    }

    event.preventDefault();

    if (isNavigating) return;

    isNavigating = true;
    loader.classList.add('active');
    window.setTimeout(() => window.location.assign(link.href), 650);
  });

  window.addEventListener('pageshow', () => {
    isNavigating = false;
    loader.classList.remove('active');
  });

  document.querySelectorAll('[data-current-year]').forEach((year) => {
    year.textContent = new Date().getFullYear();
  });

  document.querySelectorAll('[data-video-card]').forEach((card) => {
    const frame = card.querySelector('.video-project-frame');
    const thumbnail = card.querySelector('.video-drive-thumbnail');
    const video = card.querySelector('.project-video');
    const playButton = card.querySelector('.video-play-button');

    if (!frame || !thumbnail || !video || !playButton) return;

    playButton.addEventListener('click', () => {
      const videoURL = video.dataset.src;

      if (!videoURL) {
        playButton.disabled = true;
        playButton.title = 'Video preview is unavailable';
        return;
      }

      video.src = videoURL;
      video.hidden = false;
      thumbnail.hidden = true;
      playButton.hidden = true;
      frame.classList.add('is-playing');
    }, { once: true });
  });

  const search = document.querySelector('#project-search');

  if (!search) return;

  const cards = [...document.querySelectorAll('[data-project]')];
  const resultCount = document.querySelector('#project-count');
  const emptyMessage = document.querySelector('#project-empty');

  cards.forEach((card, index) => {
    card.style.setProperty('--order', index);
  });

  document.body.classList.add('project-enter');

  function filterProjects() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visibleCount = 0;

    cards.forEach((card) => {
      const cardText = card.textContent.toLowerCase();
      const isMatch = terms.every((term) => cardText.includes(term));

      card.hidden = !isMatch;

      if (isMatch) visibleCount += 1;
    });

    if (resultCount) {
      resultCount.textContent = `${visibleCount} ${
        visibleCount === 1 ? 'result' : 'results'
      }`;
    }

    if (emptyMessage) {
      emptyMessage.hidden = visibleCount !== 0;
      emptyMessage.textContent = cards.length
        ? 'No projects match your search.'
        : 'Projects coming soon.';
    }
  }

  search.addEventListener('input', filterProjects);
  filterProjects();
})();
