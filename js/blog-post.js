/**
 * Seiza no Merch — Blog Post Reader Manager (blog-post.html)
 * Mengambil artikel individual berdasarkan query param `?slug=...`
 * dan merender teks editorial, gambar, tombol share, serta artikel terkait.
 */

(function () {
  let currentArticle = null;
  let allArticles = [];

  async function init() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');

    if (!slug) {
      showNotFound();
      return;
    }

    allArticles = await SeizaApp.getArticles();
    currentArticle = allArticles.find(a => a.slug === slug);

    if (!currentArticle) {
      showNotFound();
      return;
    }

    document.title = `${currentArticle.title} — Seiza no Merch Editorial`;
    renderArticle();
    renderRelatedArticles();
    bindShareButtons();
  }

  function showNotFound() {
    const postWrapper = document.getElementById('blog-post-content');
    const notFound = document.getElementById('blog-not-found');
    if (postWrapper) postWrapper.classList.add('hidden');
    if (notFound) notFound.classList.remove('hidden');
  }

  function renderArticle() {
    const breadcrumbTitle = document.getElementById('breadcrumb-post-title');
    const categoryBadge = document.getElementById('post-category-badge');
    const titleEl = document.getElementById('post-title');
    const dateEl = document.getElementById('post-date');
    const authorEl = document.getElementById('post-author');
    const readTimeEl = document.getElementById('post-read-time');
    const heroImg = document.getElementById('post-hero-image');
    const bodyContent = document.getElementById('post-body-content');

    if (breadcrumbTitle) breadcrumbTitle.innerText = currentArticle.title;
    if (categoryBadge) categoryBadge.innerText = currentArticle.category;
    if (titleEl) titleEl.innerText = currentArticle.title;
    if (dateEl) dateEl.innerText = currentArticle.date;
    if (authorEl) authorEl.innerText = currentArticle.author;
    if (readTimeEl) readTimeEl.innerText = currentArticle.readTime;
    if (heroImg) {
      heroImg.src = currentArticle.image;
      heroImg.alt = currentArticle.title;
    }
    if (bodyContent) {
      bodyContent.innerHTML = currentArticle.content;
    }

    if (window.lucide) window.lucide.createIcons();
  }

  function bindShareButtons() {
    const currentUrl = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(currentArticle.title);

    const shareWa = document.getElementById('share-wa-btn');
    const shareX = document.getElementById('share-x-btn');
    const copyLink = document.getElementById('copy-link-btn');

    if (shareWa) {
      shareWa.href = `https://wa.me/?text=${title}%20${currentUrl}`;
    }
    if (shareX) {
      shareX.href = `https://twitter.com/intent/tweet?text=${title}&url=${currentUrl}`;
    }
    if (copyLink) {
      copyLink.addEventListener('click', () => {
        navigator.clipboard.writeText(window.location.href);
        window.showSeizaToast('Tautan artikel berhasil disalin!');
      });
    }
  }

  function renderRelatedArticles() {
    const relatedContainer = document.getElementById('related-articles-grid');
    if (!relatedContainer) return;

    const others = allArticles.filter(a => a.id !== currentArticle.id).slice(0, 3);
    relatedContainer.innerHTML = others.map(art => `
      <article class="group bg-white rounded-2xl overflow-hidden border border-neutral-200/80 hover:border-brand-hotpink/60 transition-all">
        <a href="blog-post.html?slug=${art.slug}" class="block aspect-video overflow-hidden bg-neutral-900">
          <img src="${art.image}" alt="${art.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
        </a>
        <div class="p-5">
          <span class="text-[10px] font-bold text-brand-hotpink uppercase">${art.category}</span>
          <h4 class="font-bold text-sm text-neutral-900 group-hover:text-brand-hotpink transition-colors mt-1 line-clamp-2">
            <a href="blog-post.html?slug=${art.slug}">${art.title}</a>
          </h4>
          <span class="text-[11px] text-neutral-400 block mt-2">${art.date}</span>
        </div>
      </article>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
