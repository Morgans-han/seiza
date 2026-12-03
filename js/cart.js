/**
 * Seiza no Merch — Cart Manager (Local Storage)
 * Mengelola keranjang belanja di semua halaman web secara sinkron.
 */

const CART_STORAGE_KEY = 'seiza_cart_v1';

class CartManager {
  constructor() {
    this.cart = this.loadCart();
  }

  loadCart() {
    try {
      const data = localStorage.getItem(CART_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Gagal memuat keranjang:', e);
      return [];
    }
  }

  saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.cart));
      this.notifyListeners();
    } catch (e) {
      console.error('Gagal menyimpan keranjang:', e);
    }
  }

  notifyListeners() {
    window.dispatchEvent(new CustomEvent('seiza:cart-updated', {
      detail: {
        cart: this.cart,
        count: this.getCount(),
        total: this.getTotal()
      }
    }));
  }

  /**
   * Tambahkan produk ke keranjang
   * @param {Object} product Objek produk
   * @param {String} size Ukuran produk (misal: 'L', '32')
   * @param {String} color Varian warna
   * @param {Number} qty Kuantitas
   */
  addItem(product, size = 'L', color = '', qty = 1) {
    if (!product || !product.id) return;
    const itemKey = `${product.id}_${size}_${color}`;
    const existingIndex = this.cart.findIndex(i => i.itemKey === itemKey);

    if (existingIndex > -1) {
      this.cart[existingIndex].qty += qty;
    } else {
      this.cart.push({
        itemKey,
        id: product.id,
        slug: product.slug || '',
        name: product.name,
        brand: product.brand || 'Seiza',
        price: Number(product.price) || 0,
        image: Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : (product.image || ''),
        size: size || 'All Size',
        color: color || '',
        qty: Math.max(1, qty)
      });
    }

    this.saveCart();
    return this.cart;
  }

  updateQty(itemKey, delta) {
    const item = this.cart.find(i => i.itemKey === itemKey);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      this.cart = this.cart.filter(i => i.itemKey !== itemKey);
    }

    this.saveCart();
  }

  removeItem(itemKey) {
    this.cart = this.cart.filter(i => i.itemKey !== itemKey);
    this.saveCart();
  }

  clear() {
    this.cart = [];
    this.saveCart();
  }

  getItems() {
    return [...this.cart];
  }

  getCount() {
    return this.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  getTotal() {
    return this.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  }

  /**
   * Format pesan checkout lengkap untuk dikirim ke WhatsApp admin
   */
  generateWhatsAppCheckoutMessage(customerInfo = null) {
    if (this.cart.length === 0) return '';
    let msg = `*PESANAN BARU SEIZA NO MERCH*%0A------------------------------------%0A`;

    this.cart.forEach((item, idx) => {
      const subtotal = item.price * item.qty;
      const formattedSubtotal = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(subtotal);
      msg += `%0A*${idx + 1}. ${item.name}*%0A`;
      msg += `   • Size: ${item.size}${item.color ? ` | Color: ${item.color}` : ''}%0A`;
      msg += `   • Qty: ${item.qty} pcs (${formattedSubtotal})%0A`;
    });

    const formattedTotal = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(this.getTotal());
    msg += `%0A------------------------------------%0A`;
    msg += `*TOTAL TAGIHAN:* ${formattedTotal}%0A`;
    msg += `*PENGIRIMAN:* Bebas Ongkir (Seluruh Indonesia)%0A`;

    if (customerInfo) {
      msg += `%0A*DATA PENERIMA:*%0A`;
      msg += `• Nama: ${customerInfo.name || '-'}%0A`;
      msg += `• No. WhatsApp: ${customerInfo.phone || '-'}%0A`;
      msg += `• Alamat Lengkap: ${customerInfo.address || '-'}%0A`;
      msg += `• Kota / Kode Pos: ${customerInfo.city || '-'} (${customerInfo.postalCode || '-'})%0A`;
      msg += `• Metode Pembayaran: ${customerInfo.paymentMethod || 'Transfer BCA / QRIS'}%0A`;
      if (customerInfo.notes) {
        msg += `• Catatan: ${customerInfo.notes}%0A`;
      }
    } else {
      msg += `%0A_Mohon sertakan nama dan alamat lengkap pengiriman._`;
    }

    return msg;
  }
}

// Instance Singleton
window.SeizaCart = new CartManager();
