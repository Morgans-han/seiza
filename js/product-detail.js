/**
 * Seiza no Merch — Product Detail Manager (product-detail.html)
 * Mengambil data produk berdasarkan query param `?slug=...`
 * dan merender galeri multi-foto, pemilih ukuran, kuantitas, dan pemesanan WhatsApp.
 */

(function () {
  let currentProduct = null;
  let selectedSize = '';
  let selectedColor = '';
  let selectedQty = 1;

  async function init() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');

    if (!slug) {
      showNotFound();
      return;
    }

    currentProduct = await SeizaApp.getProductBySlug(slug);
    if (!currentProduct) {
      showNotFound();
      return;
    }

    document.title = `${currentProduct.name} — Seiza no Merch`;
    selectedSize = (currentProduct.sizes && currentProduct.sizes[0]) || 'All Size';
    selectedColor = (currentProduct.colors && currentProduct.colors[0]) || '';
    selectedQty = 1;

    renderProductDetail();
    renderRelatedProducts();
  }

  function showNotFound() {
    const container = document.getElementById('product-detail-container');
    const notFound = document.getElementById('product-not-found');
    if (container) container.classList.add('hidden');
    if (notFound) notFound.classList.remove('hidden');
  }

  function renderProductDetail() {
    const container = document.getElementById('product-detail-container');
    if (!container) return;

    // Breadcrumb
    const breadcrumbCat = document.getElementById('breadcrumb-category');
    const breadcrumbName = document.getElementById('breadcrumb-product-name');
    if (breadcrumbCat) {
      breadcrumbCat.innerText = (currentProduct.category || 'Apparel').toUpperCase();
      breadcrumbCat.href = `shop.html?category=${currentProduct.category}`;
    }
    if (breadcrumbName) breadcrumbName.innerText = currentProduct.name;

    // Images
    const images = currentProduct.images && currentProduct.images.length > 0
      ? currentProduct.images
      : [currentProduct.image || ''];

    const mainImg = document.getElementById('main-product-image');
    if (mainImg) {
      mainImg.onerror = () => SeizaApp.handleImageError(mainImg, currentProduct.category, currentProduct.brand);
      mainImg.src = images[0];
      mainImg.alt = currentProduct.name;
    }

    const thumbsContainer = document.getElementById('thumbnails-container');
    if (thumbsContainer) {
      thumbsContainer.innerHTML = images.map((img, idx) => `
        <button class="thumb-btn w-16 h-16 rounded-xl border-2 ${idx === 0 ? 'border-brand-hotpink' : 'border-neutral-200'} p-1 overflow-hidden bg-white hover:border-brand-hotpink transition-colors" data-src="${img}">
          <img src="${img}" alt="${currentProduct.name} ${idx + 1}" referrerpolicy="no-referrer" onerror="SeizaApp.handleImageError(this, '${currentProduct.category}', '${currentProduct.brand}')" class="w-full h-full object-contain">
        </button>
      `).join('');

      // Bind thumbnail clicks
      document.querySelectorAll('.thumb-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.thumb-btn').forEach(b => b.classList.replace('border-brand-hotpink', 'border-neutral-200'));
          btn.classList.replace('border-neutral-200', 'border-brand-hotpink');
          mainImg.src = btn.getAttribute('data-src');
        });
      });
    }

    // Brand & Title
    const brandBadge = document.getElementById('detail-brand-badge');
    const titleEl = document.getElementById('detail-title');
    const colorwayEl = document.getElementById('detail-colorway');
    const taglineEl = document.getElementById('detail-tagline');

    if (brandBadge) brandBadge.innerText = currentProduct.brand;
    if (titleEl) titleEl.innerText = currentProduct.name;
    if (colorwayEl && currentProduct.colorway) {
      colorwayEl.innerText = `Colorway: ${currentProduct.colorway}`;
      colorwayEl.classList.remove('hidden');
    }
    if (taglineEl && currentProduct.tagline) {
      taglineEl.innerText = currentProduct.tagline;
      taglineEl.classList.remove('hidden');
    }

    // Price
    const priceEl = document.getElementById('detail-price');
    const originalPriceEl = document.getElementById('detail-original-price');
    const discountBadge = document.getElementById('detail-discount-badge');
    if (priceEl) priceEl.innerText = SeizaApp.formatRupiah(currentProduct.price);
    if (originalPriceEl && currentProduct.originalPrice) {
      originalPriceEl.innerText = SeizaApp.formatRupiah(currentProduct.originalPrice);
      originalPriceEl.classList.remove('hidden');
    }
    if (discountBadge && currentProduct.originalPrice && currentProduct.originalPrice > currentProduct.price) {
      const disc = Math.round(((currentProduct.originalPrice - currentProduct.price) / currentProduct.originalPrice) * 100);
      discountBadge.innerText = `HEMAT ${disc}%`;
      discountBadge.classList.remove('hidden');
    }

    // Description
    const descEl = document.getElementById('detail-description');
    if (descEl) descEl.innerText = currentProduct.description || '';

    // Features
    const featuresContainer = document.getElementById('detail-features-list');
    if (featuresContainer && currentProduct.features) {
      featuresContainer.innerHTML = currentProduct.features.map(f => `
        <li class="flex items-center gap-2 text-xs text-neutral-600">
          <i data-lucide="check" class="w-3.5 h-3.5 text-brand-hotpink flex-shrink-0"></i>
          <span>${f}</span>
        </li>
      `).join('');
    }

    // Size Selector
    const sizeContainer = document.getElementById('size-selector-container');
    if (sizeContainer && currentProduct.sizes && currentProduct.sizes.length > 0) {
      sizeContainer.innerHTML = currentProduct.sizes.map((s, idx) => `
        <button class="size-btn px-4 py-2 text-xs font-bold rounded-xl border ${idx === 0 ? 'border-brand-hotpink bg-pink-50 text-brand-hotpink ring-1 ring-brand-hotpink' : 'border-neutral-200 text-neutral-700 hover:border-neutral-400'} transition-all" data-size="${s}">
          ${s}
        </button>
      `).join('');

      document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.size-btn').forEach(b => {
            b.classList.remove('border-brand-hotpink', 'bg-pink-50', 'text-brand-hotpink', 'ring-1', 'ring-brand-hotpink');
            b.classList.add('border-neutral-200', 'text-neutral-700');
          });
          btn.classList.add('border-brand-hotpink', 'bg-pink-50', 'text-brand-hotpink', 'ring-1', 'ring-brand-hotpink');
          btn.classList.remove('border-neutral-200', 'text-neutral-700');
          selectedSize = btn.getAttribute('data-size');
        });
      });
    }

    // Stock
    const stockEl = document.getElementById('detail-stock-count');
    if (stockEl) stockEl.innerText = `Tersedia: ${currentProduct.stock || 12} pcs`;

    // Quantity Selector
    const qtyInput = document.getElementById('detail-qty-input');
    const qtyMinus = document.getElementById('btn-qty-minus');
    const qtyPlus = document.getElementById('btn-qty-plus');

    if (qtyMinus && qtyPlus && qtyInput) {
      qtyMinus.addEventListener('click', () => {
        if (selectedQty > 1) {
          selectedQty -= 1;
          qtyInput.value = selectedQty;
        }
      });
      qtyPlus.addEventListener('click', () => {
        selectedQty += 1;
        qtyInput.value = selectedQty;
      });
    }

    // Add to Cart Button
    const addCartBtn = document.getElementById('btn-detail-add-cart');
    if (addCartBtn) {
      addCartBtn.addEventListener('click', () => {
        window.SeizaCart.addItem(currentProduct, selectedSize, selectedColor, selectedQty);
        window.showSeizaToast(`"${currentProduct.name.substring(0, 25)}..." ditambahkan ke keranjang!`);
        window.openSeizaCart();
      });
    }

    // Buy Now Button (Langsung ke checkout)
    const buyNowBtn = document.getElementById('btn-detail-buy-now');
    if (buyNowBtn) {
      buyNowBtn.addEventListener('click', () => {
        window.SeizaCart.addItem(currentProduct, selectedSize, selectedColor, selectedQty);
        window.location.href = 'checkout.html';
      });
    }

    if (window.lucide) window.lucide.createIcons();
  }

  async function renderRelatedProducts() {
    const container = document.getElementById('related-products-grid');
    if (!container || !currentProduct) return;

    const all = await SeizaApp.getProducts();
    const related = all.filter(p => p.id !== currentProduct.id && (p.category === currentProduct.category || p.brand === currentProduct.brand)).slice(0, 3);

    if (related.length === 0) {
      const fallback = all.filter(p => p.id !== currentProduct.id).slice(0, 3);
      container.innerHTML = fallback.map(p => SeizaApp.renderProductCard(p)).join('');
    } else {
      container.innerHTML = related.map(p => SeizaApp.renderProductCard(p)).join('');
    }

    if (window.lucide) window.lucide.createIcons();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
