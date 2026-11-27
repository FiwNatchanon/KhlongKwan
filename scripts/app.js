/**
 * Application controller for Khlongkwan single-page experience.
 * Initializes data-bound sections, interactive overlays, and hero slider.
 */
(() => {
  const { PRICE, ASSETS, HERO_SLIDES, PRODUCTS } = window.KhlongkwanData;
  const Components = window.KhlongkwanComponents;
  const $ = (selector) => document.querySelector(selector);

  const state = {
    cart: [],
    activeProduct: PRODUCTS[0],
    lang: 'th',
    slide: 0,
    toastTimer: null
  };

  function findProduct(id) {
    return PRODUCTS.find((item) => item.id === id) || PRODUCTS[0];
  }

  function showToast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.remove('opacity-0', 'translate-y-5');
    el.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.classList.add('opacity-0', 'translate-y-5');
      el.classList.remove('opacity-100', 'translate-y-0');
    }, 2200);
  }

  function hydrateStaticAssets() {
    document.querySelectorAll('[data-asset]').forEach((img) => {
      const src = ASSETS[img.dataset.asset];
      if (src) img.src = src;
    });
  }

  function renderCollection() {
    $('#products').innerHTML = PRODUCTS.map((product) =>
      Components.ProductCard(product, PRODUCTS, ASSETS, PRICE)
    ).join('');
  }

  function renderColorStories() {
    $('#colorGrid').innerHTML = PRODUCTS.map((product) =>
      Components.ColorStoryCard(product, ASSETS)
    ).join('');
  }

  function renderCart() {
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = count * PRICE;

    $('#cartCount').textContent = count;
    $('#subtotal').textContent = Components.formatPrice(subtotal);
    $('#cartItems').innerHTML = state.cart.length
      ? state.cart.map((item) => Components.CartItem(item, ASSETS, PRICE)).join('')
      : '<div class="px-2.5 py-[55px] text-center text-[13px] text-[#987f73]">Your bag is waiting for something lovely.</div>';

    const checkoutBtn = $('#checkoutOpen');
    checkoutBtn.disabled = !state.cart.length;
    checkoutBtn.classList.toggle('opacity-45', !state.cart.length);
    checkoutBtn.classList.toggle('cursor-not-allowed', !state.cart.length);
  }

  function openModal(el) {
    el.classList.remove('hidden');
    el.classList.add('flex');
  }

  function closeModal(el) {
    el.classList.add('hidden');
    el.classList.remove('flex');
  }

  function openProductModal(id) {
    state.activeProduct = findProduct(id);
    $('#modalImage').src = ASSETS[state.activeProduct.image];
    $('#modalName').textContent = state.activeProduct.name;
    $('#modalColor').textContent = state.activeProduct.color;
    openModal($('#productModal'));
  }

  function addToCart(id) {
    const product = findProduct(id);
    const existing = state.cart.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ ...product, qty: 1 });
    }
    renderCart();
    const badge = $('#cartCount');
    badge.classList.remove('animate-badge-pop');
    void badge.offsetWidth;
    badge.classList.add('animate-badge-pop');
    showToast(`${product.name} added to your bag`);
  }

  function updateCartQty(id, delta) {
    const item = state.cart.find((entry) => entry.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((entry) => entry.id !== id);
    }
    renderCart();
  }

  function setHeroSlide(index) {
    state.slide = index;
    const key = HERO_SLIDES[index] || HERO_SLIDES[0];
    $('#heroImage').src = ASSETS[key];
    document.querySelectorAll('[data-slide]').forEach((dot, i) => {
      const isActive = i === index;
      dot.classList.toggle('bg-white', isActive);
      dot.classList.toggle('bg-transparent', !isActive);
      dot.classList.toggle('w-[25px]', isActive);
      dot.classList.toggle('w-[7px]', !isActive);
    });
  }

  function openCart() {
    const panel = $('#cartPanel');
    const backdrop = $('#cartBackdrop');
    panel.classList.add('is-open', 'translate-x-0', 'shadow-[-18px_0_48px_rgba(50,28,28,0.18)]');
    panel.classList.remove('translate-x-[104%]', 'shadow-[-15px_0_40px_rgba(50,28,28,0)]');
    backdrop.classList.add('opacity-100', 'visible', 'pointer-events-auto');
    backdrop.classList.remove('opacity-0', 'invisible', 'pointer-events-none');
  }

  function closeCart() {
    const panel = $('#cartPanel');
    const backdrop = $('#cartBackdrop');
    panel.classList.remove('is-open', 'translate-x-0', 'shadow-[-18px_0_48px_rgba(50,28,28,0.18)]');
    panel.classList.add('translate-x-[104%]', 'shadow-[-15px_0_40px_rgba(50,28,28,0)]');
    backdrop.classList.remove('opacity-100', 'visible', 'pointer-events-auto');
    backdrop.classList.add('opacity-0', 'invisible', 'pointer-events-none');
  }

  function closeAllOverlays() {
    closeModal($('#productModal'));
    closeCart();
    closeModal($('#checkout'));
  }

  function bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open]');
      if (openBtn) return openProductModal(openBtn.dataset.open);

      const addBtn = e.target.closest('[data-add]');
      if (addBtn) return addToCart(addBtn.dataset.add);

      const swatchBtn = e.target.closest('[data-swatch]');
      if (swatchBtn) return openProductModal(swatchBtn.dataset.swatch);

      const qtyBtn = e.target.closest('[data-qty]');
      if (qtyBtn) {
        return updateCartQty(qtyBtn.dataset.qty, Number(qtyBtn.dataset.delta));
      }

      const removeBtn = e.target.closest('[data-remove]');
      if (removeBtn) {
        state.cart = state.cart.filter((item) => item.id !== removeBtn.dataset.remove);
        return renderCart();
      }

      const closeBtn = e.target.closest('[data-close]');
      if (closeBtn) {
        return closeModal($('#' + closeBtn.dataset.close));
      }

      const dotBtn = e.target.closest('[data-slide]');
      if (dotBtn) return setHeroSlide(Number(dotBtn.dataset.slide));

      if (e.target === $('#productModal') || e.target === $('#checkout')) {
        closeModal(e.target);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });
  }

  function bindControls() {
    $('#modalAdd').addEventListener('click', () => {
      addToCart(state.activeProduct.id);
      closeModal($('#productModal'));
    });

    $('#cartOpen').addEventListener('click', openCart);
    $('#cartClose').addEventListener('click', closeCart);
    $('#cartBackdrop').addEventListener('click', closeCart);

    $('#checkoutOpen').addEventListener('click', () => {
      if (!state.cart.length) return;
      closeCart();
      openModal($('#checkout'));
    });

    $('#checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const order = 'KW-' + Math.random().toString(36).slice(2, 8).toUpperCase();
      showToast(`ขอบคุณค่ะ! คำสั่งซื้อจำลอง ${order}`);
      state.cart = [];
      renderCart();
      closeModal($('#checkout'));
      e.target.reset();
    });

    $('#menuToggle').addEventListener('click', () => {
      const navlinks = $('#navlinks');
      navlinks.classList.toggle('hidden');
      navlinks.classList.toggle('flex');
    });

    document.querySelectorAll('#navlinks a').forEach((link) => {
      link.addEventListener('click', () => {
        const navlinks = $('#navlinks');
        navlinks.classList.add('hidden');
        navlinks.classList.remove('flex');
      });
    });

    $('#langToggle').addEventListener('click', () => {
      state.lang = state.lang === 'th' ? 'en' : 'th';
      document.documentElement.lang = state.lang;
      showToast(
        state.lang === 'en'
          ? 'English labels selected · Thai product copy retained'
          : 'เปลี่ยนกลับเป็นภาษาไทยแล้ว'
      );
    });
  }

  function init() {
    hydrateStaticAssets();
    setHeroSlide(0);
    setInterval(() => setHeroSlide((state.slide + 1) % HERO_SLIDES.length), 6500);
    renderCollection();
    renderColorStories();
    renderCart();
    bindGlobalEvents();
    bindControls();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
