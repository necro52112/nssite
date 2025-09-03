(function() {
  let merchData = [];

  async function init() {
    const data = await fetchJSON('/data/merch.json');
    merchData = data ? data.products : [];
    
    renderMerchGrid();
  }

  function renderMerchGrid() {
    const container = document.getElementById('merch-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    merchData.forEach((product, index) => {
      const card = createMerchCard(product);
      setTimeout(() => {
        card.classList.add('fade-in');
      }, index * 100);
      container.appendChild(card);
    });
  }

  function createMerchCard(product) {
    const card = createElementWithClass('article', 'merch-item');
    card.setAttribute('role', 'article');
    card.setAttribute('aria-label', `Product: ${product.name}`);
    
    if (product.name.includes('LIMITED') || product.description.includes('limited')) {
      card.classList.add('limited-edition');
    }
    
    const imageContainer = createElementWithClass('div', 'merch-image');
    const img = createElementWithAttributes('img', {
      src: product.image || '/assets/images/placeholder-merch.jpg',
      alt: `${product.name} product image`,
      loading: 'lazy'
    });
    imageContainer.appendChild(img);
    
    const status = createElementWithClass('span', `merch-status ${product.status.replace('_', '-')}`);
    status.textContent = product.status.replace('_', ' ').toUpperCase();
    imageContainer.appendChild(status);
    
    const overlay = createElementWithClass('div', 'merch-overlay');
    const hoverText = createElementWithClass('div', 'merch-hover-text');
    hoverText.textContent = product.status === 'available' ? 'ACQUIRE' : 'RITUAL PENDING';
    overlay.appendChild(hoverText);
    imageContainer.appendChild(overlay);
    
    const info = createElementWithClass('div', 'merch-info');
    
    const name = createElementWithClass('h3', 'merch-name', product.name);
    const price = createElementWithClass('div', 'merch-price', product.price);
    const description = createElementWithClass('p', 'merch-description', product.description);
    
    info.appendChild(name);
    info.appendChild(price);
    info.appendChild(description);
    
    const actions = createElementWithClass('div', 'merch-actions');
    
    if (product.status === 'available' && product.link) {
      const buyButton = createElementWithAttributes('a', {
        href: product.link,
        className: 'merch-button primary',
        rel: 'noopener noreferrer',
        target: '_blank'
      }, 'ACQUIRE ARTIFACT');
      actions.appendChild(buyButton);
    } else {
      const disabledButton = createElementWithClass('button', 'merch-button disabled', 'RITUAL PENDING');
      disabledButton.disabled = true;
      actions.appendChild(disabledButton);
    }
    
    info.appendChild(actions);
    
    card.appendChild(imageContainer);
    card.appendChild(info);
    
    return card;
  }

  document.addEventListener('DOMContentLoaded', init);
})();