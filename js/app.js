/**
 * Seiza no Merch — Global App Utilities (Rollersnakes UK Footwear & Streetwear)
 */

const SeizaApp = {
  // Format mata uang Rupiah
  formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(number);
  },

  // Fallback gambar aman dan elegan tanpa merusak konsistensi produk asli
  handleImageError(img, category, brand) {
    img.onerror = null;
    const label = (brand || category || 'SEIZA').toUpperCase();
    // Gunakan placeholder SVG clean agar tidak mengganti produk dengan foto stok acak yang berbeda
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
      <rect width="100%" height="100%" fill="#f4f4f5"/>
      <circle cx="200" cy="180" r="60" fill="#e4e4e7"/>
      <path d="M175 180 L200 155 L225 180" stroke="#71717a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <text x="200" y="275" font-family="sans-serif" font-size="16" font-weight="800" fill="#18181b" text-anchor="middle" letter-spacing="1.5">${label}</text>
      <text x="200" y="298" font-family="sans-serif" font-size="11" font-weight="600" fill="#a1a1aa" text-anchor="middle">SEIZA NO MERCH DROP</text>
    </svg>`;
    img.src = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  },

  // Ambil daftar produk (prioritas data lokal window.SEIZA_PRODUCTS agar bekerja di file://)
  async getProducts() {
    if (window.SEIZA_PRODUCTS && Array.isArray(window.SEIZA_PRODUCTS) && window.SEIZA_PRODUCTS.length > 0) {
      return window.SEIZA_PRODUCTS;
    }
    try {
      const res = await fetch('data/products.json');
      if (!res.ok) throw new Error('Gagal mengambil data produk via fetch');
      return await res.json();
    } catch (e) {
      console.warn('Gagal fetch data/products.json (CORS pada file://), fallback ke window.SEIZA_PRODUCTS:', e);
      return window.SEIZA_PRODUCTS || [];
    }
  },

  // Fetch detail produk berdasarkan slug
  async getProductBySlug(slug) {
    const products = await this.getProducts();
    return products.find(p => p.slug === slug) || null;
  },

  // Ambil kategori
  async getCategories() {
    if (window.SEIZA_CATEGORIES && Array.isArray(window.SEIZA_CATEGORIES)) {
      return window.SEIZA_CATEGORIES;
    }
    try {
      const res = await fetch('data/categories.json');
      return await res.json();
    } catch (e) {
      return window.SEIZA_CATEGORIES || [];
    }
  },

  // Ambil artikel zine/berita
  async getArticles() {
    if (window.SEIZA_ARTICLES && Array.isArray(window.SEIZA_ARTICLES)) {
      return window.SEIZA_ARTICLES;
    }
    try {
      const res = await fetch('data/articles.json');
      return await res.json();
    } catch (e) {
      return window.SEIZA_ARTICLES || [];
    }
  },

  // Helper kartu katalog produk bergaya profesional Rollersnakes UK
  renderProductCard(product) {
    const image = (product.images && product.images[0]) || product.image || '';
    const discount = product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

    const badgeLabel = product.badge || (discount > 0 ? `HEMAT ${discount}%` : (product.isNew ? 'NEW IN' : ''));
    const isShoe = product.category === 'shoes';

    // Size badges preview
    const sizePills = (product.sizes && product.sizes.length > 0)
      ? product.sizes.slice(0, 5).map(s => `<span class="px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-600 text-[10px] font-semibold">${s}</span>`).join('')
      : '';

    return `
      <div class="product-card group bg-white rounded-2xl p-3.5 sm:p-4 border border-neutral-200/80 hover:border-neutral-900 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between" data-category="${product.category}">
        <!-- Image Box -->
        <div class="relative bg-[#fcfcfc] rounded-xl overflow-hidden aspect-square mb-3.5 flex items-center justify-center p-3 sm:p-4 border border-neutral-100">
          <!-- Badges -->
          <div class="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start pointer-events-none">
            <span class="bg-neutral-900 text-white text-[9px] sm:text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-wider shadow-sm">
              ${product.brand}
            </span>
            ${badgeLabel ? `
              <span class="bg-brand-hotpink text-white text-[9px] font-black px-1.5 py-0.5 rounded shadow-sm tracking-wide">
                ${badgeLabel}
              </span>
            ` : ''}
          </div>
          
          <a href="product-detail.html?slug=${product.slug}" class="block w-full h-full flex items-center justify-center overflow-hidden">
            <img src="${image}" 
                 alt="${product.name}" 
                 loading="lazy"
                 referrerpolicy="no-referrer"
                 onerror="SeizaApp.handleImageError(this, '${product.category}', '${product.brand}')"
                 class="w-full h-full object-contain group-hover:scale-108 transition-transform duration-500">
          </a>

          <!-- Hover Quick Overlay -->
          <div class="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 pointer-events-none group-hover:pointer-events-auto">
            <button onclick="SeizaApp.quickAddToCart(${product.id})" class="bg-brand-hotpink hover:bg-brand-darkpink text-white text-xs font-bold px-3.5 py-2 rounded-full shadow-lg flex items-center gap-1.5 transition-transform hover:scale-105">
              <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
              <span>+ Keranjang</span>
            </button>
            <a href="product-detail.html?slug=${product.slug}" class="bg-white hover:bg-neutral-100 text-neutral-900 text-xs font-bold px-3.5 py-2 rounded-full shadow-lg transition-transform hover:scale-105">
              Detail
            </a>
          </div>
        </div>

        <!-- Meta, Title, and Colorway -->
        <div class="flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-1 mb-1.5 text-xs">
              <div class="flex items-center gap-1 text-amber-400">
                <i data-lucide="star" class="w-3.5 h-3.5 fill-current"></i>
                <span class="text-[11px] text-neutral-600 font-bold ml-0.5">5.0</span>
                <span class="text-[10px] text-neutral-400">(${product.reviewCount || 20})</span>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                ${isShoe ? 'SKATE FOOTWEAR' : product.category.toUpperCase()}
              </span>
            </div>

            <a href="product-detail.html?slug=${product.slug}" class="font-bold text-xs sm:text-sm text-neutral-900 line-clamp-2 leading-snug group-hover:text-brand-hotpink transition-colors min-h-[2.5rem]">
              ${product.name}
            </a>

            ${product.colorway ? `
              <p class="text-[11px] text-neutral-500 font-medium mt-0.5 truncate">
                ${product.colorway}
              </p>
            ` : ''}

            ${product.tagline ? `
              <p class="text-[10px] text-neutral-400 font-semibold mt-1 tracking-tight truncate">
                ${product.tagline}
              </p>
            ` : ''}

            <!-- Size Selector Pills -->
            <div class="flex items-center gap-1 mt-2.5 flex-wrap">
              <span class="text-[9px] font-bold text-neutral-400 uppercase mr-0.5">Size:</span>
              ${sizePills}
              ${product.sizes && product.sizes.length > 5 ? `<span class="text-[10px] text-neutral-400 font-bold">+${product.sizes.length - 5}</span>` : ''}
            </div>
          </div>

          <!-- Price & Action Button (NO WhatsApp, clean e-commerce) -->
          <div class="mt-3.5 pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
            <div>
              <span class="text-sm sm:text-base font-black text-neutral-900 block leading-tight font-urban">
                ${this.formatRupiah(product.price)}
              </span>
              ${product.originalPrice ? `
                <span class="text-[10px] sm:text-[11px] text-neutral-400 line-through block leading-tight">
                  ${this.formatRupiah(product.originalPrice)}
                </span>
              ` : ''}
            </div>
            
            <button onclick="SeizaApp.quickAddToCart(${product.id})" 
                    class="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-brand-hotpink text-white transition-all flex items-center gap-1.5 text-xs font-bold shadow-sm hover:scale-105"
                    title="Tambah ke Keranjang">
              <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
              <span>Beli</span>
            </button>
          </div>
        </div>
      </div>
    `;
  },

  // Quick add to cart
  async quickAddToCart(productId) {
    const products = await this.getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const defaultSize = (product.sizes && product.sizes[0]) || 'All Size';
    const defaultColor = (product.colors && product.colors[0]) || '';

    if (window.SeizaCart) {
      window.SeizaCart.addItem(product, defaultSize, defaultColor, 1);
    }
    if (window.showSeizaToast) {
      window.showSeizaToast(`"${product.name.substring(0, 24)}..." masuk keranjang!`);
    }
    if (window.openSeizaCart) {
      window.openSeizaCart();
    }
  }
};

window.SeizaApp = SeizaApp;
