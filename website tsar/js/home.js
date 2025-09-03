(function() {
  let artists = [];
  let videos = [];

  async function init() {
    artists = await loadArtists();
    videos = await loadVideos();
    
    renderLatestReleases();
    renderFeaturedArtists();
  }

  function renderLatestReleases() {
    const container = document.getElementById('latest-releases');
    if (!container) return;
    
    const latestVideos = videos
      .filter(video => video.status === 'released' || video.status === 'preview')
      .sort((a, b) => new Date(b.release_date) - new Date(a.release_date))
      .slice(0, 6);
    
    container.innerHTML = '';
    
    latestVideos.forEach(video => {
      const card = createReleaseCard(video);
      container.appendChild(card);
    });
  }

  function createReleaseCard(video) {
    const artist = getArtistBySlug(artists, video.artist_slug);
    const card = createElementWithClass('article', 'release-card');
    
    card.setAttribute('role', 'article');
    card.setAttribute('aria-label', `${video.title} by ${artist ? artist.name : 'Unknown'}`);
    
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
    const artistName = createElementWithClass('p', 'release-artist', artist ? artist.name : 'UNKNOWN');
    
    info.appendChild(title);
    info.appendChild(artistName);
    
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
    
    card.tabIndex = 0;
    
    return card;
  }

  function renderFeaturedArtists() {
    const container = document.getElementById('featured-artists');
    if (!container) return;
    
    container.innerHTML = '';
    
    artists.forEach(artist => {
      const card = createArtistCard(artist);
      container.appendChild(card);
    });
  }

  function createArtistCard(artist) {
    const card = createElementWithClass('div', 'artist-card');
    
    const link = createElementWithAttributes('a', {
      href: `/artists/${artist.slug}.html`,
      className: 'artist-link'
    });
    
    const avatar = createElementWithClass('div', 'artist-avatar');
    const img = createElementWithAttributes('img', {
      src: artist.avatar || '/assets/images/placeholder-artist.jpg',
      alt: `${artist.name} avatar`,
      loading: 'lazy'
    });
    avatar.appendChild(img);
    
    const name = createElementWithClass('span', 'artist-name', artist.name);
    const genre = createElementWithClass('span', 'artist-genre', artist.tags.join(' / ').toUpperCase());
    
    link.appendChild(avatar);
    link.appendChild(name);
    link.appendChild(genre);
    
    card.appendChild(link);
    
    return card;
  }

  document.addEventListener('DOMContentLoaded', init);
})();