/**
 * Seiza no Merch — Reusable UI Components
 * Otomatis me-render Header, Navigation, Cart Drawer, Footer, dan Floating Buttons
 * di semua halaman (index.html, shop.html, product-detail.html, blog.html, contact.html, dll.)
 */

(function () {
  const CURRENT_PAGE = window.location.pathname.split('/').pop() || 'index.html';

  function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(number);
  }

  // 1. Render Header
  function renderHeader() {
    const target = document.getElementById('seiza-header');
    if (!target) return;

    const navLinks = [
      { label: 'HOME', href: 'index.html' },
      { label: 'SHOP / KATALOG', href: 'shop.html' },
      { label: 'KATEGORI', href: 'categories.html' },
      { label: 'EDITORIAL / NEWS', href: 'blog.html' },
      { label: 'ABOUT US', href: 'about.html' },
      { label: 'KONTAK', href: 'contact.html' }
    ];

    const navHtml = navLinks.map(link => {
      const isActive = CURRENT_PAGE === link.href ||
        (CURRENT_PAGE === 'blog-post.html' && link.href === 'blog.html') ||
        (CURRENT_PAGE === 'product-detail.html' && link.href === 'shop.html') ||
        ((CURRENT_PAGE === 'shoes.html' || CURRENT_PAGE === 'jacket.html' || CURRENT_PAGE === 'caps.html' || CURRENT_PAGE === 'pants.html') && link.href === 'categories.html');
      return `<a href="${link.href}" class="whitespace-nowrap ${isActive ? 'text-brand-hotpink font-bold' : 'text-neutral-700 hover:text-brand-hotpink'} transition-colors">${link.label}</a>`;
    }).join('');

    const mobileNavHtml = navLinks.map(link => {
      const isActive = CURRENT_PAGE === link.href ||
        (CURRENT_PAGE === 'blog-post.html' && link.href === 'blog.html') ||
        (CURRENT_PAGE === 'product-detail.html' && link.href === 'shop.html') ||
        ((CURRENT_PAGE === 'shoes.html' || CURRENT_PAGE === 'jacket.html' || CURRENT_PAGE === 'caps.html' || CURRENT_PAGE === 'pants.html') && link.href === 'categories.html');
      return `<a href="${link.href}" class="block px-3 py-2 text-sm font-semibold ${isActive ? 'text-brand-hotpink bg-pink-50' : 'text-neutral-700 hover:bg-neutral-50'} rounded-md">${link.label}</a>`;
    }).join('');

    target.innerHTML = `
      <header class="sticky top-0 z-50 bg-white border-b border-neutral-100 shadow-sm">
        <!-- Top Announcement Bar -->
        <div class="bg-neutral-950 text-white text-xs py-2 px-4 transition-all">
          <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div class="flex items-center gap-3">
              <span class="flex items-center gap-1 text-neutral-400 font-medium">
                <i data-lucide="map-pin" class="w-3.5 h-3.5 text-brand-hotpink"></i>
                Banjarsari, Surakarta
              </span>
              <span class="text-neutral-600 hidden sm:inline">•</span>
              <a href="shop.html" class="inline-flex items-center gap-1.5 hover:text-brand-pink transition-colors group">
                <span class="bg-brand-hotpink text-white text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded">Promo</span>
                <span class="font-semibold text-neutral-200 group-hover:underline">Flash Sale! Get 25% OFF – Limited Time Only!</span>
              </a>
            </div>
            <div class="flex items-center gap-3 text-neutral-400">
              <a href="https://www.instagram.com/seizanm" target="_blank" rel="noopener noreferrer" title="Instagram @seizanm" class="hover:text-brand-hotpink transition-colors">
                <i data-lucide="instagram" class="w-4 h-4"></i>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" title="TikTok" class="hover:text-white transition-colors">
                <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" title="YouTube" class="hover:text-red-500 transition-colors">
                <i data-lucide="youtube" class="w-4 h-4"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- Main Navbar -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
          <div class="flex items-center justify-between gap-4">
            <!-- Brand Logo -->
            <a href="index.html" class="flex items-center gap-3 group">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-hotpink to-pink-500 flex items-center justify-center shadow-md shadow-pink-500/20 group-hover:scale-105 transition-transform overflow-hidden">
                <img src="https://seizanomerch.gt.tc/wp-content/uploads/2026/10/Picsart_26-10-28_20-25-47-2911-scaled.jpg" 
                     alt="Logo Seiza no Merch" 
                     class="w-full h-full object-cover"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'text-white font-black text-xl\\'>S</span>';">
              </div>
              <div>
                <span class="text-xl font-black tracking-tighter uppercase font-urban block leading-none">
                  SEIZA <span class="text-brand-hotpink">NO MERCH</span>
                </span>
                <span class="text-[10px] tracking-widest text-neutral-400 uppercase font-semibold block mt-0.5">Streetwear & Skate</span>
              </div>
            </a>

            <!-- Desktop Links (1 Menu = 1 Halaman) -->
            <nav class="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-semibold tracking-wide">
              ${navHtml}
            </nav>

            <!-- Actions & Search -->
            <div class="flex items-center gap-2.5">
              <div class="relative hidden lg:block w-56">
                <input type="text" 
                       id="global-search-input" 
                       placeholder="Cari streetwear..." 
                       class="w-full pl-9 pr-4 py-2 bg-neutral-100 hover:bg-neutral-200/70 focus:bg-white text-xs font-medium rounded-full border border-transparent focus:border-brand-hotpink focus:outline-none transition-all">
                <i data-lucide="search" class="w-4 h-4 text-neutral-400 absolute left-3 top-2.5"></i>
              </div>

              <!-- Cart Icon Button -->
              <button id="btn-toggle-cart" class="p-2 rounded-full hover:bg-neutral-100 text-neutral-700 hover:text-brand-hotpink transition-colors relative" title="Keranjang Belanja">
                <i data-lucide="shopping-bag" class="w-5 h-5"></i>
                <span id="global-cart-badge" class="absolute -top-1 -right-1 bg-brand-hotpink text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
              </button>

              <!-- CTA Katalog -->
              <a href="shop.html" 
                 class="hidden sm:inline-flex items-center gap-1.5 bg-neutral-950 hover:bg-brand-hotpink text-white text-xs font-bold px-4 py-2 rounded-full shadow-sm transition-all hover:scale-105">
                <i data-lucide="compass" class="w-3.5 h-3.5"></i>
                <span>Katalog</span>
              </a>

              <!-- Mobile Menu Button -->
              <button id="btn-toggle-mobile" class="md:hidden p-2 rounded-lg text-neutral-700 hover:bg-neutral-100" aria-label="Toggle Menu">
                <i data-lucide="menu" class="w-6 h-6"></i>
              </button>
            </div>
          </div>

          <!-- Mobile Dropdown -->
          <div id="global-mobile-menu" class="hidden md:hidden pt-4 pb-2 border-t border-neutral-100 mt-3 space-y-1">
            <div class="px-2 pb-2">
              <input type="text" 
                     id="mobile-global-search" 
                     placeholder="Cari jacket, pants, caps..." 
                     class="w-full px-4 py-2 bg-neutral-100 text-xs rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-hotpink">
            </div>
            ${mobileNavHtml}
          </div>
        </div>
      </header>
    `;

    // Bind Mobile Menu
    const mobileBtn = document.getElementById('btn-toggle-mobile');
    const mobileMenu = document.getElementById('global-mobile-menu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    }

    // Bind Global Search Input Enter key
    const searchInput = document.getElementById('global-search-input');
    const mobileSearchInput = document.getElementById('mobile-global-search');
    const onSearch = (q) => {
      if (q && q.trim()) {
        window.location.href = `shop.html?search=${encodeURIComponent(q.trim())}`;
      }
    };
    if (searchInput) searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') onSearch(e.target.value); });
    if (mobileSearchInput) mobileSearchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') onSearch(e.target.value); });
  }

  // 2. Render Slide-Over Cart Drawer
  function renderCartDrawer() {
    let target = document.getElementById('seiza-cart-drawer');
    if (!target) {
      target = document.createElement('div');
      target.id = 'seiza-cart-drawer';
      document.body.appendChild(target);
    }

    target.innerHTML = `
      <div id="drawer-overlay" class="fixed inset-0 bg-neutral-950/60 z-50 opacity-0 pointer-events-none transition-opacity duration-300 backdrop-blur-sm"></div>
      <aside id="drawer-panel" class="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl transform translate-x-full transition-transform duration-300 flex flex-col justify-between">
        <!-- Drawer Header -->
        <div class="p-5 border-b border-neutral-200 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <i data-lucide="shopping-bag" class="w-5 h-5 text-brand-hotpink"></i>
            <h3 class="font-urban font-black text-lg uppercase tracking-tight">Keranjang Belanja</h3>
            <span id="drawer-item-count" class="text-xs bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded-full font-bold">0 item</span>
          </div>
          <button id="btn-close-drawer" class="p-2 rounded-full hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <!-- Drawer Content -->
        <div id="drawer-items-container" class="flex-1 overflow-y-auto p-5 space-y-4">
          <div id="drawer-empty-state" class="h-full flex flex-col items-center justify-center text-center py-12 text-neutral-400">
            <i data-lucide="shopping-bag" class="w-16 h-16 stroke-1 mb-3 text-neutral-300"></i>
            <p class="font-bold text-neutral-700 text-sm">Keranjang Anda masih kosong</p>
            <p class="text-xs text-neutral-400 max-w-xs mt-1">Pilih produk streetwear favorit Anda di katalog untuk mulai belanja.</p>
            <a href="shop.html" class="mt-4 text-xs font-bold text-brand-hotpink hover:underline">
              Jelajahi Katalog Toko →
            </a>
          </div>
          <div id="drawer-items-list" class="space-y-3"></div>
        </div>

        <!-- Drawer Footer -->
        <div id="drawer-footer" class="p-5 border-t border-neutral-200 bg-neutral-50 space-y-3">
          <div class="flex items-center justify-between text-sm">
            <span class="text-neutral-500 font-medium">Total Tagihan:</span>
            <span id="drawer-total-price" class="text-xl font-black text-neutral-900 font-urban">Rp 0</span>
          </div>
          <p class="text-[11px] text-neutral-400 leading-tight">
            *Bebas ongkos kirim ke seluruh Indonesia. Pengiriman dari Banjarsari, Surakarta.
          </p>
          <div class="grid grid-cols-2 gap-2">
            <a href="cart.html" class="py-3 text-center border border-neutral-300 hover:border-neutral-900 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors">
              Lihat Keranjang
            </a>
            <a href="checkout.html" 
               class="py-3 bg-neutral-900 hover:bg-brand-hotpink text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-1.5 transition-colors text-center">
              <i data-lucide="credit-card" class="w-4 h-4"></i>
              <span>Checkout</span>
            </a>
          </div>
        </div>
      </aside>
    `;

    // Drawer Toggles
    const overlay = document.getElementById('drawer-overlay');
    const panel = document.getElementById('drawer-panel');
    const closeBtn = document.getElementById('btn-close-drawer');
    const openBtn = document.getElementById('btn-toggle-cart');

    window.openSeizaCart = () => {
      overlay.classList.remove('opacity-0', 'pointer-events-none');
      overlay.classList.add('opacity-100');
      panel.classList.remove('translate-x-full');
    };

    window.closeSeizaCart = () => {
      overlay.classList.remove('opacity-100');
      overlay.classList.add('opacity-0', 'pointer-events-none');
      panel.classList.add('translate-x-full');
    };

    if (openBtn) openBtn.addEventListener('click', window.openSeizaCart);
    if (closeBtn) closeBtn.addEventListener('click', window.closeSeizaCart);
    if (overlay) overlay.addEventListener('click', window.closeSeizaCart);

    // Sinkronisasi Data Keranjang
    function updateDrawerUI() {
      if (!window.SeizaCart) return;
      const cart = window.SeizaCart.getItems();
      const count = window.SeizaCart.getCount();
      const total = window.SeizaCart.getTotal();

      const badge = document.getElementById('global-cart-badge');
      const drawerCount = document.getElementById('drawer-item-count');
      const drawerTotal = document.getElementById('drawer-total-price');
      const emptyState = document.getElementById('drawer-empty-state');
      const listEl = document.getElementById('drawer-items-list');

      if (badge) badge.innerText = count;
      if (drawerCount) drawerCount.innerText = `${count} item`;
      if (drawerTotal) drawerTotal.innerText = formatRupiah(total);

      if (count === 0) {
        if (emptyState) emptyState.classList.remove('hidden');
        if (listEl) listEl.innerHTML = '';
      } else {
        if (emptyState) emptyState.classList.add('hidden');
        if (listEl) {
          listEl.innerHTML = cart.map(item => `
            <div class="flex items-center gap-3 p-3 bg-neutral-50 rounded-xl border border-neutral-100">
              <img src="${item.image}" alt="${item.name}" referrerpolicy="no-referrer" onerror="if(window.SeizaApp)SeizaApp.handleImageError(this,'${item.category || ''}','${item.brand || ''}')" class="w-14 h-14 object-contain rounded-lg bg-white p-1">
              <div class="flex-1 min-w-0">
                <h5 class="text-xs font-bold text-neutral-900 truncate">${item.name}</h5>
                <div class="text-[11px] text-neutral-500 font-medium">Size: ${item.size}</div>
                <span class="text-xs font-black text-brand-hotpink">${formatRupiah(item.price)}</span>
                <div class="flex items-center gap-2 mt-1.5">
                  <button onclick="window.SeizaCart.updateQty('${item.itemKey}', -1)" class="w-5 h-5 rounded bg-neutral-200 hover:bg-neutral-300 text-xs font-bold flex items-center justify-center">-</button>
                  <span class="text-xs font-bold px-1">${item.qty}</span>
                  <button onclick="window.SeizaCart.updateQty('${item.itemKey}', 1)" class="w-5 h-5 rounded bg-neutral-200 hover:bg-neutral-300 text-xs font-bold flex items-center justify-center">+</button>
                </div>
              </div>
              <button onclick="window.SeizaCart.removeItem('${item.itemKey}')" class="text-neutral-400 hover:text-red-500 p-1" title="Hapus item">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
          `).join('');
          if (window.lucide) window.lucide.createIcons();
        }
      }
    }

    window.addEventListener('seiza:cart-updated', updateDrawerUI);
    updateDrawerUI();
  }

  // 3. Render Footer
  function renderFooter() {
    const target = document.getElementById('seiza-footer');
    if (!target) return;

    target.innerHTML = `
      <footer class="bg-neutral-950 text-white pt-16 pb-12 border-t border-neutral-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-neutral-800">
            <!-- Brand Info -->
            <div class="lg:col-span-2 space-y-4">
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-brand-hotpink flex items-center justify-center font-black text-white text-lg font-urban">
                  S
                </div>
                <span class="text-xl font-black uppercase font-urban tracking-tight">
                  SEIZA <span class="text-brand-hotpink">NO MERCH</span>
                </span>
              </div>
              <p class="text-neutral-400 text-xs leading-relaxed max-w-sm">
                Eksplorasi estetika streetwear independen dan kultur skateboard. Mengusung konsep “Wear Your Chaos” untuk mereka yang berani tampil otentik dan berbeda.
              </p>
              <div class="flex items-center gap-3 text-neutral-400 pt-2">
                <a href="https://www.instagram.com/seizanm" target="_blank" class="w-8 h-8 rounded-full bg-neutral-900 hover:bg-brand-hotpink hover:text-white flex items-center justify-center transition-colors">
                  <i data-lucide="instagram" class="w-4 h-4"></i>
                </a>
                <a href="https://tiktok.com" target="_blank" class="w-8 h-8 rounded-full bg-neutral-900 hover:bg-white hover:text-black flex items-center justify-center transition-colors">
                  <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/></svg>
                </a>
                <a href="https://youtube.com" target="_blank" class="w-8 h-8 rounded-full bg-neutral-900 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors">
                  <i data-lucide="youtube" class="w-4 h-4"></i>
                </a>
              </div>
            </div>

            <!-- Links: Company -->
            <div>
              <h4 class="font-urban font-black text-sm uppercase tracking-wider mb-4 text-neutral-200">COMPANY</h4>
              <ul class="space-y-2 text-xs text-neutral-400">
                <li><a href="about.html" class="hover:text-brand-hotpink transition-colors">About Us</a></li>
                <li><a href="blog.html" class="hover:text-brand-hotpink transition-colors">Skate Zine / Blog</a></li>
                <li><a href="index.html#testimonials" class="hover:text-brand-hotpink transition-colors">Customer Reviews</a></li>
                <li><a href="faq.html" class="hover:text-brand-hotpink transition-colors">FAQ & Kebijakan Toko</a></li>
              </ul>
            </div>

            <!-- Links: Kategori -->
            <div>
              <h4 class="font-urban font-black text-sm uppercase tracking-wider mb-4 text-neutral-200">KATEGORI</h4>
              <ul class="space-y-2 text-xs text-neutral-400">
                <li><a href="shoes.html" class="hover:text-brand-hotpink transition-colors">SHOES (Sepatu Skate)</a></li>
                <li><a href="jacket.html" class="hover:text-brand-hotpink transition-colors">JACKET & Outerwear</a></li>
                <li><a href="caps.html" class="hover:text-brand-hotpink transition-colors">CAPS (Topi & Beanie)</a></li>
                <li><a href="pants.html" class="hover:text-brand-hotpink transition-colors">PANTS & Baggy Denim</a></li>
                <li><a href="shop.html" class="hover:text-brand-hotpink transition-colors">Semua Produk →</a></li>
              </ul>
            </div>

            <!-- Hubungi Kami (2 Divisi: Produk & Service) -->
            <div>
              <h4 class="font-urban font-black text-sm uppercase tracking-wider mb-4 text-neutral-200">HUBUNGI KAMI</h4>
              <ul class="space-y-3 text-xs text-neutral-400">
                <li class="flex items-start gap-2">
                  <i data-lucide="package" class="w-4 h-4 text-brand-hotpink flex-shrink-0 mt-0.5"></i>
                  <a href="contact.html#kontak-produk" class="hover:text-white transition-colors">
                    <span class="block text-neutral-200 font-semibold">01. Kontak Produk</span>
                    <span>Tanya stok, sizing &amp; fitting</span>
                  </a>
                </li>
                <li class="flex items-start gap-2">
                  <i data-lucide="headphones" class="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5"></i>
                  <a href="contact.html#kontak-service" class="hover:text-white transition-colors">
                    <span class="block text-neutral-200 font-semibold">02. Kontak Service</span>
                    <span>Resi, retur &amp; klaim garansi</span>
                  </a>
                </li>
                <li class="flex items-center gap-2">
                  <i data-lucide="mail" class="w-4 h-4 text-neutral-400 flex-shrink-0"></i>
                  <a href="mailto:062502047@ush.ac.id" class="hover:text-white">062502047@ush.ac.id</a>
                </li>
                <li class="flex items-start gap-2">
                  <i data-lucide="map-pin" class="w-4 h-4 text-neutral-400 flex-shrink-0 mt-0.5"></i>
                  <span>Banjarsari, Surakarta (Area USH)</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Copyright & Payments -->
          <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
            <p>© 2026 <span class="text-white font-bold">Seiza no Merch</span>. All Rights Reserved. Crafted for Urban Chaos.</p>
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-[10px] uppercase font-bold text-neutral-400 mr-1">Pembayaran:</span>
              <span class="px-2 py-0.5 bg-neutral-900 border border-neutral-800 rounded text-[10px] font-bold text-white">QRIS</span>
              <span class="px-2 py-0.5 bg-neutral-900 border border-neutral-800 rounded text-[10px] font-bold text-blue-400">BCA</span>
              <span class="px-2 py-0.5 bg-neutral-900 border border-neutral-800 rounded text-[10px] font-bold text-yellow-500">Mandiri</span>
              <span class="px-2 py-0.5 bg-neutral-900 border border-neutral-800 rounded text-[10px] font-bold text-cyan-400">GoPay</span>
              <span class="px-2 py-0.5 bg-neutral-900 border border-neutral-800 rounded text-[10px] font-bold text-purple-400">OVO</span>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  // 4. Render Floating Buttons & Toast
  function renderFloatingActions() {
    let target = document.getElementById('seiza-floating-actions');
    if (!target) {
      target = document.createElement('div');
      target.id = 'seiza-floating-actions';
      document.body.appendChild(target);
    }

    target.innerHTML = `
      <!-- Floating Scroll To Top -->
      <button id="btn-scroll-top-global" 
              class="fixed bottom-6 right-6 z-40 w-11 h-11 bg-neutral-900/80 hover:bg-brand-hotpink text-white rounded-full shadow-lg backdrop-blur-md flex items-center justify-center transition-all opacity-0 pointer-events-none" 
              aria-label="Kembali ke atas">
        <i data-lucide="arrow-up" class="w-5 h-5"></i>
      </button>

      <!-- Global Toast Notification -->
      <div id="seiza-global-toast" class="fixed bottom-6 left-6 z-50 bg-neutral-950 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 transform -translate-y-10 opacity-0 pointer-events-none transition-all duration-300 border border-neutral-800">
        <div class="w-2 h-2 rounded-full bg-brand-hotpink animate-ping"></div>
        <span id="seiza-toast-message" class="text-xs font-semibold">Produk berhasil ditambahkan!</span>
      </div>
    `;

    // Bind Scroll Top
    const btnScroll = document.getElementById('btn-scroll-top-global');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 350) {
        btnScroll.classList.remove('opacity-0', 'pointer-events-none');
        btnScroll.classList.add('opacity-100');
      } else {
        btnScroll.classList.remove('opacity-100');
        btnScroll.classList.add('opacity-0', 'pointer-events-none');
      }
    });
    btnScroll.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Global Toast Function
    window.showSeizaToast = (message) => {
      const toast = document.getElementById('seiza-global-toast');
      const msg = document.getElementById('seiza-toast-message');
      if (!toast || !msg) return;
      msg.innerText = message;
      toast.classList.remove('opacity-0', 'pointer-events-none', '-translate-y-10');
      toast.classList.add('opacity-100', 'translate-y-0');
      setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'pointer-events-none', '-translate-y-10');
      }, 3000);
    };
  }

  // Inisialisasi Otomatis Saat DOM Siap
  function init() {
    renderHeader();
    renderCartDrawer();
    renderFooter();
    renderFloatingActions();
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
