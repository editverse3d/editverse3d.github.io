const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const featuredVideos = document.querySelectorAll('.featured-video');
const visibleFeatured = new Set();
const manuallyPaused = new WeakSet();

function loadFeatured(video) {
  if (!video.dataset.src) return;
  video.src = video.dataset.src;
  delete video.dataset.src;
}

const featuredLoader = new IntersectionObserver(entries => {
  entries.forEach(({ target: video, isIntersecting }) => {
    if (!isIntersecting) return;
    loadFeatured(video);
    featuredLoader.unobserve(video);
  });
}, { rootMargin: '300px 0px' });

const featuredPlayback = new IntersectionObserver(entries => {
  entries.forEach(({ target: video, isIntersecting }) => {
    if (isIntersecting) {
      visibleFeatured.add(video);
      loadFeatured(video);
      if (!reducedMotion.matches && !manuallyPaused.has(video)) {
        video.play().catch(() => {});
      }
    } else {
      visibleFeatured.delete(video);
      video.pause();
    }
  });
});

featuredVideos.forEach(video => {
  featuredLoader.observe(video);
  featuredPlayback.observe(video);
  video.addEventListener('pause', () => {
    if (visibleFeatured.has(video) && !reducedMotion.matches && video.paused) {
      manuallyPaused.add(video);
    }
  });
  video.addEventListener('play', () => manuallyPaused.delete(video));
});

reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    document.querySelectorAll('#results video').forEach(video => video.pause());
  } else {
    visibleFeatured.forEach(video => {
      if (!manuallyPaused.has(video)) video.play().catch(() => {});
    });
  }
});

document.querySelectorAll('.clip-toggle').forEach(button => {
  const video = button.querySelector('video');
  const play = () => video.play().catch(() => {});
  const stop = () => {
    video.pause();
    video.currentTime = 0;
  };

  button.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && !reducedMotion.matches) play();
  });
  button.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') stop();
  });
  button.addEventListener('click', () => {
    if (video.paused) play();
    else stop();
  });
  video.addEventListener('play', () => button.setAttribute('aria-pressed', 'true'));
  video.addEventListener('pause', () => button.setAttribute('aria-pressed', 'false'));
});

document.querySelectorAll('#results details').forEach(gallery => {
  gallery.addEventListener('toggle', () => {
    if (gallery.open) return;
    gallery.querySelectorAll('video').forEach(video => {
      video.pause();
      video.currentTime = 0;
    });
  });
});
