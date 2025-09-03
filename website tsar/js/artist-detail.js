(function() {
  let artists = [];
  let videos = [];

  async function init() {
    artists = await loadArtists();
    videos = await loadVideos();
    
    renderArtistVideos();
  }

  function renderArtistVideos() {
    const container = document.getElementById('artist-videos');
    if (!container || typeof artistSlug === 'undefined') return;
    
    const artistVideos = getVideosByArtist(videos, artistSlug);
    
    if (artistVideos.length === 0) {
      container.innerHTML = '<p class="no-content">No transmissions available yet.</p>';
      return;
    }
    
    container.innerHTML = '';
    
    artistVideos.forEach(video => {
      const card = createVideoCard(video);
      container.appendChild(card);
    });
  }

  function createVideoCard(video) {
    const card = createElementWithClass('article', 'release-card');
    card.setAttribute('role', 'article');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Video: ${video.title}`);
    
    const thumbnail = createElementWithClass('div', 'release-thumbnail');
    const img = createElementWithAttributes('img', {
      src: video.poster || '/assets/images/placeholder.jpg',
      alt: `${video.title} thumbnail`,
      loading: 'lazy'
    });
    thumbnail.appendChild(img);
    
    const status = createElementWithClass('span', 'release-status', video.status.replace('_', ' ').toUpperCase());
    thumbnail.appendChild(status);
    
    const info = createElementWithClass('div', 'release-info');
    const title = createElementWithClass('h3', 'release-title', video.title);
    const date = createElementWithClass('p', 'release-date', formatDate(video.release_date));
    
    info.appendChild(title);
    info.appendChild(date);
    
    if (video.duration) {
      const duration = createElementWithClass('p', 'release-duration', formatDuration(video.duration));
      info.appendChild(duration);
    }
    
    card.appendChild(thumbnail);
    card.appendChild(info);
    
    card.addEventListener('click', () => {
      window.location.href = `/videos/${video.slug}.html`;
    });
    
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.location.href = `/videos/${video.slug}.html`;
      }
    });
    
    return card;
  }

  document.addEventListener('DOMContentLoaded', init);
})();