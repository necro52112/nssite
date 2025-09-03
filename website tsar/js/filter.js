(function() {
  let currentFilter = 'all';
  let filterButtons = [];

  function init() {
    filterButtons = document.querySelectorAll('.filter-button');
    
    filterButtons.forEach(button => {
      button.addEventListener('click', handleFilterClick);
    });
  }

  function handleFilterClick(e) {
    const button = e.target;
    const filter = button.getAttribute('data-filter');
    
    if (filter === currentFilter) return;
    
    filterButtons.forEach(btn => {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    });
    
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    
    currentFilter = filter;
    
    if (typeof filterVideos === 'function') {
      filterVideos(filter);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();