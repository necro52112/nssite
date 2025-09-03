(function() {
  let navToggle = null;
  let navMenu = null;
  let isOpen = false;

  function init() {
    navToggle = document.querySelector('.nav-toggle');
    navMenu = document.querySelector('.nav-menu');
    
    if (!navToggle || !navMenu) return;
    
    navToggle.addEventListener('click', toggleNav);
    
    document.addEventListener('click', handleOutsideClick);
    
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && isOpen) {
        closeNav();
      }
    });
  }

  function toggleNav() {
    isOpen = !isOpen;
    updateNavState();
  }

  function closeNav() {
    isOpen = false;
    updateNavState();
  }

  function updateNavState() {
    navToggle.setAttribute('aria-expanded', isOpen.toString());
    navMenu.classList.toggle('active', isOpen);
    
    if (isOpen) {
      const firstLink = navMenu.querySelector('a');
      if (firstLink) {
        setTimeout(() => firstLink.focus(), 100);
      }
    }
  }

  function handleOutsideClick(e) {
    if (isOpen && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      closeNav();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();