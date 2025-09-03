(function() {
  let audioElement = null;
  let audioToggle = null;
  let isPlaying = false;
  let hasUserInteracted = false;

  function init() {
    audioElement = document.getElementById('ambient-audio');
    audioToggle = document.getElementById('audio-toggle');
    
    if (!audioElement || !audioToggle) return;
    
    audioElement.volume = 0.3;
    
    audioToggle.addEventListener('click', toggleAudio);
    
    document.addEventListener('click', handleFirstInteraction, { once: true });
    document.addEventListener('keydown', handleFirstInteraction, { once: true });
    
    updateAudioToggleState();
  }

  function handleFirstInteraction() {
    hasUserInteracted = true;
    if (!isPlaying) {
      showAudioPrompt();
    }
  }

  function showAudioPrompt() {
    const prompt = createElementWithClass('div', 'audio-prompt');
    prompt.innerHTML = `
      <p>Enable ambient audio for full experience?</p>
      <button class="button" onclick="enableAudio()">Enable</button>
      <button class="button" onclick="dismissAudioPrompt()">No Thanks</button>
    `;
    prompt.style.cssText = `
      position: fixed;
      bottom: 100px;
      right: 20px;
      background: var(--color-bg-secondary);
      border: 2px solid var(--color-blood-primary);
      padding: var(--spacing-lg);
      border-radius: var(--radius-md);
      z-index: 200;
      animation: slide-in 0.3s ease-out;
    `;
    
    document.body.appendChild(prompt);
    
    window.enableAudio = () => {
      toggleAudio();
      prompt.remove();
    };
    
    window.dismissAudioPrompt = () => {
      prompt.remove();
    };
    
    setTimeout(() => {
      if (prompt.parentNode) {
        prompt.remove();
      }
    }, 10000);
  }

  function toggleAudio() {
    if (!audioElement) return;
    
    if (isPlaying) {
      audioElement.pause();
      isPlaying = false;
    } else {
      const playPromise = audioElement.play();
      
      if (playPromise !== undefined) {
        playPromise.then(() => {
          isPlaying = true;
          updateAudioToggleState();
        }).catch(error => {
          console.log('Audio playback prevented:', error);
          isPlaying = false;
          updateAudioToggleState();
        });
      }
    }
    
    updateAudioToggleState();
  }

  function updateAudioToggleState() {
    if (!audioToggle) return;
    
    const pressed = isPlaying ? 'true' : 'false';
    audioToggle.setAttribute('aria-pressed', pressed);
    
    const icon = audioToggle.querySelector('.audio-icon');
    const srText = audioToggle.querySelector('.sr-only');
    
    if (isPlaying) {
      icon.textContent = '🔊';
      srText.textContent = 'Audio is playing';
    } else {
      icon.textContent = '🔇';
      srText.textContent = 'Audio is muted';
    }
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes slide-in {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);

  document.addEventListener('DOMContentLoaded', init);
})();