/**
 * Seiza no Merch — Checkout Manager (checkout.html)
 * Memvalidasi data pelanggan, pilihan metode pembayaran transfer/QRIS,
 * dan mengirim rangkuman pesanan lengkap langsung ke WhatsApp Admin.
 */

(function () {
  let selectedPayment = 'BCA';

  function init() {
    if (!window.SeizaCart || window.SeizaCart.getCount() === 0) {
      alert('Keranjang belanja Anda masih kosong. Silakan pilih produk terlebih dahulu.');
      window.location.href = 'shop.html';
      return;
    }

    renderCheckoutItems();
    bindPaymentMethods();
    bindFormSubmit();
  }

  function renderCheckoutItems() {
    const list = document.getElementById('checkout-items-list');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const totalEl = document.getElementById('checkout-total');

    if (!list) return;

    const items = window.SeizaCart.getItems();
    const total = window.SeizaCart.getTotal();

    list.innerHTML = items.map(item => `
      <div class="flex items-center gap-3 py-3 border-b border-neutral-100 last:border-0">
        <div class="relative w-14 h-14 rounded-xl bg-neutral-50 p-1.5 border border-neutral-100 flex-shrink-0">
          <img src="${item.image}" alt="${item.name}" referrerpolicy="no-referrer" onerror="SeizaApp.handleImageError(this, '${item.category || ''}', '${item.brand || ''}')" class="w-full h-full object-contain">
          <span class="absolute -top-1.5 -right-1.5 bg-neutral-900 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
            ${item.qty}
          </span>
        </div>
        <div class="flex-1 min-w-0">
          <h5 class="text-xs font-bold text-neutral-900 truncate">${item.name}</h5>
          <span class="text-[11px] text-neutral-500 font-medium">Ukuran: ${item.size}</span>
          <div class="text-xs font-black text-brand-hotpink mt-0.5">
            ${SeizaApp.formatRupiah(item.price * item.qty)}
          </div>
        </div>
      </div>
    `).join('');

    if (subtotalEl) subtotalEl.innerText = SeizaApp.formatRupiah(total);
    if (totalEl) totalEl.innerText = SeizaApp.formatRupiah(total);
  }

  function bindPaymentMethods() {
    const paymentOptions = document.querySelectorAll('.payment-option');
    const bcaDetails = document.getElementById('bca-details');
    const mandiriDetails = document.getElementById('mandiri-details');
    const qrisDetails = document.getElementById('qris-details');

    paymentOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        paymentOptions.forEach(o => {
          o.classList.remove('border-brand-hotpink', 'bg-pink-50/50', 'ring-1', 'ring-brand-hotpink');
          o.classList.add('border-neutral-200');
        });
        opt.classList.add('border-brand-hotpink', 'bg-pink-50/50', 'ring-1', 'ring-brand-hotpink');
        opt.classList.remove('border-neutral-200');

        selectedPayment = opt.getAttribute('data-method');

        if (bcaDetails) bcaDetails.classList.toggle('hidden', selectedPayment !== 'BCA');
        if (mandiriDetails) mandiriDetails.classList.toggle('hidden', selectedPayment !== 'Mandiri');
        if (qrisDetails) qrisDetails.classList.toggle('hidden', selectedPayment !== 'QRIS');
      });
    });
  }

  function bindFormSubmit() {
    const form = document.getElementById('checkout-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('cust-name').value.trim();
      const phone = document.getElementById('cust-phone').value.trim();
      const address = document.getElementById('cust-address').value.trim();
      const city = document.getElementById('cust-city').value.trim();
      const postalCode = document.getElementById('cust-postal').value.trim();
      const notes = document.getElementById('cust-notes').value.trim();

      if (!name || !phone || !address || !city) {
        alert('Mohon lengkapi seluruh data pengiriman yang bertanda bintang (*).');
        return;
      }

      const customerInfo = {
        name,
        phone,
        address,
        city,
        postalCode,
        paymentMethod: selectedPayment === 'QRIS' ? 'QRIS All Payment' : `Transfer Bank ${selectedPayment}`,
        notes
      };

      // Buat pesan WhatsApp
      const waMsg = window.SeizaCart.generateWhatsAppCheckoutMessage(customerInfo);
      const waUrl = `https://wa.me/6289505972455?text=${waMsg}`;

      // Buka chat WhatsApp
      window.open(waUrl, '_blank');

      // Tampilkan Modal Sukses
      showSuccessModal(name, selectedPayment);
    });
  }

  function showSuccessModal(name, payment) {
    const modal = document.getElementById('checkout-success-modal');
    const msg = document.getElementById('modal-success-desc');
    if (modal) {
      if (msg) {
        msg.innerText = `Terima kasih ${name}, pesanan Anda telah diteruskan ke WhatsApp Admin (+62 895-0597-2455). Silakan selesaikan pembayaran melalui ${payment} dan kirim bukti transfer di chat.`;
      }
      modal.classList.remove('hidden');
    }
  }

  window.closeCheckoutModalAndClear = () => {
    if (window.SeizaCart) window.SeizaCart.clear();
    window.location.href = 'index.html';
  };

  document.addEventListener('DOMContentLoaded', init);
})();
