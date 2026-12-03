/**
 * Seiza no Merch — Blog & Skate Zine Manager (blog.html)
 * Mengambil artikel dari `data/articles.json`, mengelola filter kategori, dan pencarian.
 */

(function () {
  let allArticles = [];
  let selectedCategory = 'all';
  let searchQuery = '';

  async function init() {
    allArticles = await SeizaApp.getArticles();
    bindEvents();
    applyFilter();
  }

  function bindEvents() {
    // Category Buttons
    document.querySelectorAll('.blog-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.blog-cat-btn').forEach(b => {
          b.classList.remove('bg-neutral-900', 'text-white');
          b.classList.add('bg-white', 'text-neutral-700', 'hover:bg-neutral-100');
        });
        btn.classList.add('bg-neutral-900', 'text-white');
        btn.classList.remove('bg-white', 'text-neutral-700', 'hover:bg-neutral-100');

        selectedCategory = btn.getAttribute('data-cat');
        applyFilter();
      });
    });

    // Search Input
    const searchInput = document.getElementById('blog-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        applyFilter();
      });
    }
  }

  function applyFilter() {
    let filtered = allArticles.filter(art => {
      if (selectedCategory !== 'all' && art.category !== selectedCategory) {
        return false;
      }
      if (searchQuery) {
        const matchTitle = art.title.toLowerCase().includes(searchQuery);
        const matchExcerpt = (art.excerpt || '').toLowerCase().includes(searchQuery);
        if (!matchTitle && !matchExcerpt) return false;
      }
      return true;
    });

    renderArticles(filtered);
  }

  function renderArticles(articles) {
    const featuredContainer = document.getElementById('blog-featured-container');
    const gridContainer = document.getElementById('blog-articles-grid');
    const emptyState = document.getElementById('blog-empty-state');

    if (articles.length === 0) {
      if (featuredContainer) featuredContainer.classList.add('hidden');
      if (gridContainer) gridContainer.classList.add('hidden');
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    // Jika tanpa pencarian dan kategori 'all', buat artikel pertama sebagai Featured Hero Card
    if (selectedCategory === 'all' && !searchQuery && articles.length > 0) {
      const featured = articles[0];
      const rest = articles.slice(1);

      if (featuredContainer) {
        featuredContainer.classList.remove('hidden');
        featuredContainer.innerHTML = `
          <div class="relative bg-neutral-950 rounded-3xl overflow-hidden text-white shadow-xl group border border-neutral-800">
            <div class="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div class="lg:col-span-7 aspect-video lg:aspect-auto h-full min-h-[340px] overflow-hidden">
                <img src="${featured.image}" alt="${featured.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
              </div>
              <div class="lg:col-span-5 p-8 lg:p-12 space-y-4">
                <div class="flex items-center gap-2">
                  <span class="bg-brand-hotpink text-white text-[10px] font-black uppercase px-2.5 py-1 rounded">
                    ${featured.category}
                  </span>
                  <span class="text-xs text-neutral-400 font-medium">${featured.date} • ${featured.readTime}</span>
                </div>
                <h3 class="text-2xl sm:text-3xl font-black uppercase font-urban leading-tight group-hover:text-brand-hotpink transition-colors">
                  <a href="blog-post.html?slug=${featured.slug}">${featured.title}</a>
                </h3>
                <p class="text-xs sm:text-sm text-neutral-400 leading-relaxed line-clamp-3">
                  ${featured.excerpt}
                </p>
                <div class="pt-2">
                  <a href="blog-post.html?slug=${featured.slug}" class="inline-flex items-center gap-2 px-6 py-3 bg-brand-hotpink hover:bg-brand-darkpink text-white font-bold text-xs uppercase tracking-wider rounded-full shadow-lg transition-transform hover:scale-105">
                    <span>Baca Artikel Penuh</span>
                    <i data-lucide="arrow-right" class="w-4 h-4"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      if (gridContainer) {
        gridContainer.classList.remove('hidden');
        gridContainer.innerHTML = rest.map(art => renderArticleCard(art)).join('');
      }
    } else {
      // Tampilkan semua di grid
      if (featuredContainer) featuredContainer.classList.add('hidden');
      if (gridContainer) {
        gridContainer.classList.remove('hidden');
        gridContainer.innerHTML = articles.map(art => renderArticleCard(art)).join('');
      }
    }

    if (window.lucide) window.lucide.createIcons();
  }

  function renderArticleCard(art) {
    return `
      <article class="group bg-white rounded-2xl overflow-hidden border border-neutral-200/80 hover:border-brand-hotpink/60 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
        <a href="blog-post.html?slug=${art.slug}" class="block relative aspect-video overflow-hidden bg-neutral-900">
          <span class="absolute top-3 left-3 z-10 bg-neutral-900/90 backdrop-blur-sm text-white text-[10px] font-black uppercase px-2 py-0.5 rounded">
            ${art.category}
          </span>
          <img src="${art.image}" alt="${art.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
        </a>
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-2 text-[11px] text-neutral-400 font-semibold mb-2">
              <span>${art.date}</span>
              <span>•</span>
              <span>${art.readTime}</span>
            </div>
            <h4 class="font-bold text-base text-neutral-900 group-hover:text-brand-hotpink transition-colors line-clamp-2 leading-snug">
              <a href="blog-post.html?slug=${art.slug}">${art.title}</a>
            </h4>
            <p class="text-xs text-neutral-500 mt-2 line-clamp-3 leading-relaxed">
              ${art.excerpt}
            </p>
          </div>
          <div class="mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between">
            <span class="text-[11px] text-neutral-400 font-medium">By ${art.author}</span>
            <a href="blog-post.html?slug=${art.slug}" class="inline-flex items-center gap-1 text-xs font-black text-brand-hotpink group-hover:underline">
              <span>BACA</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  document.addEventListener('DOMContentLoaded', init);
})();
