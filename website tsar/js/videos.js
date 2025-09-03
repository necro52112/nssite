(function() {
  let artists = [];
  let videos = [];
  let currentFilter = 'all';

  async function init() {
    artists = await loadArtists();
    videos = await loadVideos();
    
    renderVideosGrid();
  }

  function renderVideosGrid(filter = 'all') {
    const container = document.getElementById('videos-grid');
    if (!container) return;
    
    const filteredVideos = filter === 'all' 
      ? videos 
      : videos.filter(video => video.status === filter);
    
    if (filteredVideos.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <h3>NO TRANSMISSIONS FOUND</h3>
          <p>Try adjusting your frequency.</p>
        </div>
      `;
      return;
    }
    
    container.innerHTML = '';
    
    filteredVideos.forEach((video, index) => {
      const card = createVideoCard(video);
      setTimeout(() => {
        card.classList.add('fade-in');
      }, index * 50);
      container.appendChild(card);
    });
  }

  function createVideoCard(video) {
    const artist = getArtistBySlug(artists, video.artist_slug);
    
    const card = createElementWithClass('article', 'video-card');
    card.setAttribute('role', 'article');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Video: ${video.title} by ${artist ? artist.name : 'Unknown'}`);
    card.setAttribute('data-status', video.status);
    
    const thumbnail = createElementWithClass('div', 'video-thumbnail');
    
    if (video.poster) {
      const img = createElementWithAttributes('img', {
        src: video.poster,
        alt: `${video.title} thumbnail`,
        loading: 'lazy'
      });
      thumbnail.appendChild(img);
      
      if (video.status !== 'coming_soon') {
        const overlay = createElementWithClass('div', 'video-overlay');
        const playButton = createElementWithClass('div', 'play-button');
        overlay.appendChild(playButton);
        thumbnail.appendChild(overlay);
      }
    } else {
      thumbnail.classList.add('static');
    }
    
    const statusBadge = createElementWithClass('span', `video-status-badge ${video.status}`);
    statusBadge.textContent = video.status.replace('_', ' ').toUpperCase();
    thumbnail.appendChild(statusBadge);
    
    if (video.duration && video.status !== 'coming_soon') {
      const duration = createElementWithClass('span', 'video-duration');
      duration.textContent = formatDuration(video.duration);
      thumbnail.appendChild(duration);
    }
    
    const info = createElementWithClass('div', 'video-info');
    const title = createElementWithClass('h3', 'video-title', video.title);
    
    const meta = createElementWithClass('div', 'video-meta');
    const artistName = createElementWithClass('span', 'video-artist', artist ? artist.name : 'UNKNOWN');
    const date = createElementWithClass('span', 'video-date', formatDate(video.release_date));
    
    meta.appendChild(artistName);
    meta.appendChild(date);
    
    info.appendChild(title);
    info.appendChild(meta);
    
    card.appendChild(thumbnail);
    card.appendChild(info);
    
    card.addEventListener('click', () => {
      if (video.status !== 'coming_soon') {
        window.location.href = `/videos/${video.slug}.html`;
      }
    });
    
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (video.status !== 'coming_soon') {
          window.location.href = `/videos/${video.slug}.html`;
        }
      }
    });
    
    return card;
  }

  window.filterVideos = function(filter) {
    const container = document.getElementById('videos-grid');
    container.classList.add('filtering');
    
    setTimeout(() => {
      renderVideosGrid(filter);
      container.classList.remove('filtering');
    }, 300);
  };

  document.addEventListener('DOMContentLoaded', init);
})();