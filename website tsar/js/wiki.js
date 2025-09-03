(function() {
  let wikiData = [];

  async function init() {
    wikiData = await fetchJSON('/data/wiki.json');
    
    if (wikiData && wikiData.categories) {
      renderWikiCategories();
    }
  }

  function renderWikiCategories() {
    const container = document.getElementById('wiki-categories');
    if (!container) return;
    
    container.innerHTML = '';
    
    wikiData.categories.forEach(category => {
      const categoryCard = createCategoryCard(category);
      container.appendChild(categoryCard);
    });
  }

  function createCategoryCard(category) {
    const card = createElementWithClass('article', 'wiki-category');
    card.setAttribute('role', 'article');
    
    const header = createElementWithClass('div', 'wiki-category-header');
    const title = createElementWithClass('h2', 'wiki-category-title', category.name);
    const description = createElementWithClass('p', 'wiki-category-description', category.description);
    
    header.appendChild(title);
    header.appendChild(description);
    
    const articles = createElementWithClass('ul', 'wiki-articles');
    
    category.articles.forEach(article => {
      const listItem = createElementWithClass('li', 'wiki-article-item');
      
      const link = createElementWithAttributes('a', {
        href: `/wiki/articles/${article.slug}.html`,
        className: 'wiki-article-link'
      });
      
      const articleTitle = createElementWithClass('h3', 'wiki-article-title', article.title);
      const excerpt = createElementWithClass('p', 'wiki-article-excerpt', article.excerpt);
      const date = createElementWithClass('time', 'wiki-article-date', formatDate(article.date));
      date.setAttribute('datetime', article.date);
      
      link.appendChild(articleTitle);
      link.appendChild(excerpt);
      link.appendChild(date);
      
      listItem.appendChild(link);
      articles.appendChild(listItem);
    });
    
    card.appendChild(header);
    card.appendChild(articles);
    
    return card;
  }

  document.addEventListener('DOMContentLoaded', init);
})();