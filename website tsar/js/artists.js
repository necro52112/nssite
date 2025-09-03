(function() {
  let artists = [];
  let videos = [];

  async function init() {
    artists = await loadArtists();
    videos = await loadVideos();
    
    renderArtistsGrid();
  }

  function renderArtistsGrid() {
    const container = document.getElementById('artists-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    artists.forEach(artist => {
      const card = createArtistCard(artist);
      container.appendChild(card);
    });
  }

  function createArtistCard(artist) {
    const videoCount = getVideosByArtist(videos, artist.slug).length;
    
    const card = createElementWithClass('article', 'artist-card-full');
    card.setAttribute('role', 'article');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Artist: ${artist.name}`);
    
    const header = createElementWithClass('div', 'artist-header');
    const headerBg = createElementWithClass('div', 'artist-header-bg');
    headerBg.style.backgroundImage = `url('${artist.avatar || '/assets/images/placeholder-artist.jpg'}')`;
    header.appendChild(headerBg);
    
    const avatarContainer = createElementWithClass('div', 'artist-avatar-large');
    const avatarImg = createElementWithAttributes('img', {
      src: artist.avatar || '/assets/images/placeholder-artist.jpg',
      alt: `${artist.name} avatar`,
      loading: 'lazy'
    });
    avatarContainer.appendChild(avatarImg);
    header.appendChild(avatarContainer);
    
    const body = createElementWithClass('div', 'artist-body');
    
    const name = createElementWithClass('h2', 'artist-name-large', artist.name);
    body.appendChild(name);
    
    const tags = createElementWithClass('div', 'artist-tags');
    artist.tags.forEach(tag => {
      const tagElement = createElementWithClass('span', 'artist-tag', tag);
      tags.appendChild(tagElement);
    });
    body.appendChild(tags);
    
    const bio = createElementWithClass('p', 'artist-bio', artist.bio);
    body.appendChild(bio);
    
    const stats = createElementWithClass('div', 'artist-stats');
    
    const videoStat = createElementWithClass('div', 'artist-stat');
    const videoValue = createElementWithClass('span', 'artist-stat-value', videoCount.toString());
    const videoLabel = createElementWithClass('span', 'artist-stat-label', 'Transmissions');
    videoStat.appendChild(videoValue);
    videoStat.appendChild(videoLabel);
    stats.appendChild(videoStat);
    
    const channelStat = createElementWithClass('div', 'artist-stat');
    const channelValue = createElementWithClass('span', 'artist-stat-value', 'ACTIVE');
    const channelLabel = createElementWithClass('span', 'artist-stat-label', 'Status');
    channelStat.appendChild(channelValue);
    channelStat.appendChild(channelLabel);
    stats.appendChild(channelStat);
    
    body.appendChild(stats);
    
    card.appendChild(header);
    card.appendChild(body);
    
    card.addEventListener('click', () => {
      window.location.href = `/artists/${artist.slug}.html`;
    });
    
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.location.href = `/artists/${artist.slug}.html`;
      }
    });
    
    return card;
  }

  document.addEventListener('DOMContentLoaded', init);
})();