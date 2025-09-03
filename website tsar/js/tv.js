(function() {
  let artists = [];
  let videos = [];
  let modal = null;
  let modalTitle = null;
  let modalArtist = null;
  let modalVideoLink = null;
  let modalArtistLink = null;
  let modalVideoContainer = null;
  let currentVideo = null;
  let focusedElementBeforeModal = null;

  async function init() {
    artists = await loadArtists();
    videos = await loadVideos();
    
    initModal();
    renderTVChannels();
    setupKeyboardNavigation();
  }

  function initModal() {
    modal = document.getElementById('video-modal');
    modalTitle = document.getElementById('modal-title');
    modalArtist = document.getElementById('modal-artist');
    modalVideoLink = document.getElementById('modal-video-link');
    modalArtistLink = document.getElementById('modal-artist-link');
    modalVideoContainer = document.getElementById('modal-video-container');
    
    const closeButtons = modal.querySelectorAll('[data-modal-close]');
    closeButtons.forEach(button => {
      button.addEventListener('click', closeModal);
    });
    
    modal.addEventListener('keydown', handleModalKeydown);
  }

  function renderTVChannels() {
    const tvGrid = document.getElementById('tv-grid');
    tvGrid.innerHTML = '';
    
    videos.forEach((video, index) => {
      const channel = createTVChannel(video, index);
      tvGrid.appendChild(channel);
    });
  }

  function createTVChannel(video, index) {
    const artist = getArtistBySlug(artists, video.artist_slug);
    const channel = createElementWithClass('div', 'tv-channel');
    channel.setAttribute('role', 'gridcell');
    channel.setAttribute('tabindex', '0');
    channel.setAttribute('aria-label', `Channel ${index + 1}: ${video.title} by ${artist ? artist.name : 'Unknown'}`);
    
    const frame = createElementWithClass('div', 'tv-frame');
    const screen = createElementWithClass('div', 'tv-screen');
    const content = createElementWithClass('div', 'tv-content');
    
    if (video.status === 'coming_soon' || !video.poster) {
      content.classList.add('static');
      const noSignal = createElementWithClass('div', 'tv-no-signal');
      const noSignalTitle = createElementWithClass('h3', '', 'NO TRANSMISSION');
      const noSignalText = createElementWithClass('p', '', video.release_date ? formatDate(video.release_date) : 'SIGNAL LOST');
      noSignal.appendChild(noSignalTitle);
      noSignal.appendChild(noSignalText);
      content.appendChild(noSignal);
    } else {
      content.style.backgroundImage = `url('${video.poster}')`;
      
      const info = createElementWithClass('div', 'tv-content-info');
      const title = createElementWithClass('div', 'tv-content-title', video.title);
      const artistName = createElementWithClass('div', 'tv-content-artist', artist ? artist.name : 'UNKNOWN');
      info.appendChild(title);
      info.appendChild(artistName);
      content.appendChild(info);
    }
    
    const statusBadge = createElementWithClass('div', `tv-content-status ${video.status}`);
    statusBadge.textContent = video.status.replace('_', ' ').toUpperCase();
    content.appendChild(statusBadge);
    
    screen.appendChild(content);
    frame.appendChild(screen);
    
    const powerLight = createElementWithClass('div', 'tv-power-light');
    frame.appendChild(powerLight);
    
    const controls = createElementWithClass('div', 'tv-controls');
    controls.appendChild(createElementWithClass('div', 'tv-control-knob'));
    controls.appendChild(createElementWithClass('div', 'tv-control-knob'));
    frame.appendChild(controls);
    
    channel.appendChild(frame);
    
    if (video.status !== 'coming_soon') {
      channel.addEventListener('click', () => openModal(video));
      channel.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(video);
        }
      });
    }
    
    return channel;
  }

  function openModal(video) {
    const artist = getArtistBySlug(artists, video.artist_slug);
    
    focusedElementBeforeModal = document.activeElement;
    
    modalTitle.textContent = video.title;
    modalArtist.textContent = artist ? `BY ${artist.name}` : 'BY UNKNOWN';
    
    modalVideoLink.href = `/videos/${video.slug}.html`;
    modalArtistLink.href = artist ? `/artists/${artist.slug}.html` : '#';
    
    modalVideoContainer.innerHTML = '';
    
    if (video.preview_src || video.full_src) {
      const videoElement = createElementWithAttributes('video', {
        controls: true,
        poster: video.poster,
        'aria-label': `Video: ${video.title}`
      });
      
      const source = createElementWithAttributes('source', {
        src: video.status === 'released' ? video.full_src : video.preview_src,
        type: 'video/mp4'
      });
      
      videoElement.appendChild(source);
      modalVideoContainer.appendChild(videoElement);
      currentVideo = videoElement;
    } else {
      const placeholder = createElementWithClass('div', 'video-placeholder');
      placeholder.style.backgroundImage = `url('${video.poster}')`;
      placeholder.style.backgroundSize = 'cover';
      placeholder.style.backgroundPosition = 'center';
      placeholder.style.width = '100%';
      placeholder.style.height = '100%';
      modalVideoContainer.appendChild(placeholder);
    }
    
    modal.removeAttribute('hidden');
    modal.querySelector('.modal-close').focus();
    
    document.body.style.overflow = 'hidden';
    trapFocus(modal);
  }

  function closeModal() {
    if (currentVideo) {
      currentVideo.pause();
      currentVideo = null;
    }
    
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
    
    if (focusedElementBeforeModal) {
      focusedElementBeforeModal.focus();
    }
  }

  function handleModalKeydown(e) {
    if (e.key === 'Escape') {
      closeModal();
    }
  }

  function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
      'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusableElement = focusableElements[0];
    const lastFocusableElement = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', function(e) {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstFocusableElement) {
            lastFocusableElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastFocusableElement) {
            firstFocusableElement.focus();
            e.preventDefault();
          }
        }
      }
    });
  }

  function setupKeyboardNavigation() {
    const tvGrid = document.getElementById('tv-grid');
    const channels = tvGrid.querySelectorAll('.tv-channel');
    
    tvGrid.addEventListener('keydown', (e) => {
      const currentIndex = Array.from(channels).indexOf(document.activeElement);
      let nextIndex = currentIndex;
      
      switch(e.key) {
        case 'ArrowRight':
          nextIndex = currentIndex + 1;
          break;
        case 'ArrowLeft':
          nextIndex = currentIndex - 1;
          break;
        case 'ArrowDown':
          nextIndex = currentIndex + getGridColumns();
          break;
        case 'ArrowUp':
          nextIndex = currentIndex - getGridColumns();
          break;
        default:
          return;
      }
      
      if (nextIndex >= 0 && nextIndex < channels.length) {
        e.preventDefault();
        channels[nextIndex].focus();
      }
    });
  }

  function getGridColumns() {
    const grid = document.getElementById('tv-grid');
    const gridStyle = window.getComputedStyle(grid);
    const columns = gridStyle.getPropertyValue('grid-template-columns').split(' ').length;
    return columns;
  }

  document.addEventListener('DOMContentLoaded', init);
})();