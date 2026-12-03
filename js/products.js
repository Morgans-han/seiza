/**
 * Seiza no Merch — Products Catalog Manager (shop.html)
 * Mengelola filter kategori, brand, rentang harga, sortir, dan pencarian instan.
 */

(function () {
  let allProducts = [];
  let filteredProducts = [];
  let currentFilters = {
    category: 'all',
    brand: 'all',
    minPrice: 0,
    maxPrice: 2500000,
    search: '',
    sort: 'newest'
  };

  // Baca URL Search Params saat halaman dimuat
  function initParams() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('category')) currentFilters.category = params.get('category').toLowerCase();
    if (params.has('brand')) currentFilters.brand = params.get('brand').toLowerCase();
    if (params.has('search')) currentFilters.search = params.get('search').toLowerCase();
    if (params.has('sort')) currentFilters.sort = params.get('sort');
    if (params.has('minPrice')) currentFilters.minPrice = Number(params.get('minPrice')) || 0;
    if (params.has('maxPrice')) currentFilters.maxPrice = Number(params.get('maxPrice')) || 2500000;
  }

  // Ambil data produk
  async function loadProducts() {
    allProducts = await SeizaApp.getProducts();
    syncFilterUIFromState();
    applyFilters();
  }

  // Sinkronisasi Form Filter dengan state
  function syncFilterUIFromState() {
    // Search input
    const searchInput = document.getElementById('shop-search-input');
    if (searchInput && currentFilters.search) searchInput.value = currentFilters.search;

    // Category buttons
    document.querySelectorAll('.cat-filter-btn').forEach(btn => {
      const cat = btn.getAttribute('data-cat');
      if (cat === currentFilters.category) {
        btn.classList.add('bg-neutral-900', 'text-white');
        btn.classList.remove('text-neutral-600', 'hover:bg-neutral-100');
      } else {
        btn.classList.remove('bg-neutral-900', 'text-white');
        btn.classList.add('text-neutral-600', 'hover:bg-neutral-100');
      }
    });

    // Brand Radios / Buttons
    document.querySelectorAll('.brand-filter-btn').forEach(btn => {
      const b = btn.getAttribute('data-brand');
      if (b === currentFilters.brand) {
        btn.classList.add('border-brand-hotpink', 'bg-pink-50', 'text-brand-hotpink');
        btn.classList.remove('border-neutral-200', 'text-neutral-600');
      } else {
        btn.classList.remove('border-brand-hotpink', 'bg-pink-50', 'text-brand-hotpink');
        btn.classList.add('border-neutral-200', 'text-neutral-600');
      }
    });

    // Price slider
    const priceSlider = document.getElementById('price-range-slider');
    const priceLabel = document.getElementById('price-range-label');
    if (priceSlider) {
      priceSlider.value = currentFilters.maxPrice;
      if (priceLabel) priceLabel.innerText = SeizaApp.formatRupiah(currentFilters.maxPrice);
    }

    // Sort select
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) sortSelect.value = currentFilters.sort;
  }

  // Terapkan Filter & Sortir
  function applyFilters() {
    filteredProducts = allProducts.filter(item => {
      // Filter Kategori
      if (currentFilters.category !== 'all' && item.category !== currentFilters.category) {
        return false;
      }
      // Filter Brand
      if (currentFilters.brand !== 'all' && !item.brand.toLowerCase().includes(currentFilters.brand.toLowerCase())) {
        return false;
      }
      // Filter Harga
      if (item.price < currentFilters.minPrice || item.price > currentFilters.maxPrice) {
        return false;
      }
      // Filter Pencarian
      if (currentFilters.search) {
        const q = currentFilters.search.toLowerCase();
        const matchName = item.name.toLowerCase().includes(q);
        const matchBrand = item.brand.toLowerCase().includes(q);
        const matchDesc = (item.description || '').toLowerCase().includes(q);
        if (!matchName && !matchBrand && !matchDesc) return false;
      }
      return true;
    });

    // Sortir
    if (currentFilters.sort === 'price-asc') {
      filteredProducts.sort((a, b) => a.price - b.price);
    } else if (currentFilters.sort === 'price-desc') {
      filteredProducts.sort((a, b) => b.price - a.price);
    } else if (currentFilters.sort === 'rating') {
      filteredProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (currentFilters.sort === 'name') {
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // newest
      filteredProducts.sort((a, b) => b.id - a.id);
    }

    renderGrid();
    renderActiveFilterBadges();
  }

  // Render Grid Produk
  function renderGrid() {
    const grid = document.getElementById('shop-product-grid');
    const emptyState = document.getElementById('shop-empty-state');
    const countLabel = document.getElementById('products-count-label');

    if (countLabel) {
      countLabel.innerText = `Menampilkan ${filteredProducts.length} produk`;
    }

    if (!grid) return;

    if (filteredProducts.length === 0) {
      grid.classList.add('hidden');
      if (emptyState) emptyState.classList.remove('hidden');
    } else {
      if (emptyState) emptyState.classList.add('hidden');
      grid.classList.remove('hidden');
      grid.innerHTML = filteredProducts.map(product => SeizaApp.renderProductCard(product)).join('');
      if (window.lucide) window.lucide.createIcons();
    }
  }

  // Render Badge Filter Aktif
  function renderActiveFilterBadges() {
    const container = document.getElementById('active-filters-badges');
    if (!container) return;

    const badges = [];

    if (currentFilters.category !== 'all') {
      badges.push(`
        <span class="inline-flex items-center gap-1 bg-neutral-900 text-white text-xs px-2.5 py-1 rounded-full">
          Kategori: <strong class="uppercase">${currentFilters.category}</strong>
          <button onclick="window.SeizaShop.setCategory('all')" class="hover:text-red-400 ml-1">✕</button>
        </span>
      `);
    }

    if (currentFilters.brand !== 'all') {
      badges.push(`
        <span class="inline-flex items-center gap-1 bg-neutral-900 text-white text-xs px-2.5 py-1 rounded-full">
          Brand: <strong class="uppercase">${currentFilters.brand}</strong>
          <button onclick="window.SeizaShop.setBrand('all')" class="hover:text-red-400 ml-1">✕</button>
        </span>
      `);
    }

    if (currentFilters.search) {
      badges.push(`
        <span class="inline-flex items-center gap-1 bg-neutral-900 text-white text-xs px-2.5 py-1 rounded-full">
          Cari: "<em>${currentFilters.search}</em>"
          <button onclick="window.SeizaShop.setSearch('')" class="hover:text-red-400 ml-1">✕</button>
        </span>
      `);
    }

    if (currentFilters.maxPrice < 2500000) {
      badges.push(`
        <span class="inline-flex items-center gap-1 bg-neutral-900 text-white text-xs px-2.5 py-1 rounded-full">
          Max: <strong>${SeizaApp.formatRupiah(currentFilters.maxPrice)}</strong>
          <button onclick="window.SeizaShop.setMaxPrice(2500000)" class="hover:text-red-400 ml-1">✕</button>
        </span>
      `);
    }

    if (badges.length > 0) {
      badges.push(`
        <button onclick="window.SeizaShop.resetAll()" class="text-xs text-brand-hotpink hover:underline font-bold py-1">
          Reset Semua Filter
        </button>
      `);
      container.innerHTML = badges.join('');
      container.classList.remove('hidden');
    } else {
      container.innerHTML = '';
      container.classList.add('hidden');
    }
  }

  // Public Methods
  window.SeizaShop = {
    setCategory(cat) {
      currentFilters.category = cat;
      syncFilterUIFromState();
      applyFilters();
    },
    setBrand(brand) {
      currentFilters.brand = brand;
      syncFilterUIFromState();
      applyFilters();
    },
    setSearch(q) {
      currentFilters.search = q;
      syncFilterUIFromState();
      applyFilters();
    },
    setMaxPrice(val) {
      currentFilters.maxPrice = Number(val);
      syncFilterUIFromState();
      applyFilters();
    },
    setSort(sortVal) {
      currentFilters.sort = sortVal;
      applyFilters();
    },
    resetAll() {
      currentFilters = {
        category: 'all',
        brand: 'all',
        minPrice: 0,
        maxPrice: 2500000,
        search: '',
        sort: 'newest'
      };
      const searchInput = document.getElementById('shop-search-input');
      if (searchInput) searchInput.value = '';
      syncFilterUIFromState();
      applyFilters();
    }
  };

  // Event Listeners Binding
  document.addEventListener('DOMContentLoaded', () => {
    initParams();
    loadProducts();

    // Category click
    document.querySelectorAll('.cat-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.SeizaShop.setCategory(btn.getAttribute('data-cat'));
      });
    });

    // Brand click
    document.querySelectorAll('.brand-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.SeizaShop.setBrand(btn.getAttribute('data-brand'));
      });
    });

    // Price slider
    const priceSlider = document.getElementById('price-range-slider');
    const priceLabel = document.getElementById('price-range-label');
    if (priceSlider) {
      priceSlider.addEventListener('input', (e) => {
        if (priceLabel) priceLabel.innerText = SeizaApp.formatRupiah(e.target.value);
      });
      priceSlider.addEventListener('change', (e) => {
        window.SeizaShop.setMaxPrice(e.target.value);
      });
    }

    // Sort select
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        window.SeizaShop.setSort(e.target.value);
      });
    }

    // Search bar
    const searchInput = document.getElementById('shop-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        window.SeizaShop.setSearch(e.target.value);
      });
    }

    // Mobile filter toggle
    const toggleFilterBtn = document.getElementById('btn-toggle-filter-mobile');
    const filterSidebar = document.getElementById('filter-sidebar');
    if (toggleFilterBtn && filterSidebar) {
      toggleFilterBtn.addEventListener('click', () => {
        filterSidebar.classList.toggle('hidden');
      });
    }
  });
})();
