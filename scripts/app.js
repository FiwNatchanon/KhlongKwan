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
    heroTimer: null,
    dragStart: null,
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

  function renderChrome() {
    $('#siteHeader').innerHTML = Components.Navbar();
    $('#siteFooter').innerHTML = Components.Footer();
    $('#socialLinks').innerHTML = Components.SocialLinks();
    applyLanguage();
  }

  function applyLanguage() {
    const language = state.lang;
    document.documentElement.lang = language;
    document.title = language === 'en'
      ? 'Khlongkwan — Beyond Beauty, Beyond Colors'
      : 'คล้องขวัญ — งดงามเหนือกาลเวลา สีสันเหนือคำบรรยาย';
    document.querySelectorAll('[data-th][data-en]').forEach((element) => {
      element.textContent = element.dataset[language];
    });
    document.querySelectorAll('[data-th-html][data-en-html]').forEach((element) => {
      element.innerHTML = element.dataset[`${language}Html`];
    });
    document.querySelectorAll('[data-th-aria][data-en-aria]').forEach((element) => {
      element.setAttribute('aria-label', element.dataset[`${language}Aria`]);
    });
    document.querySelectorAll('[data-th-placeholder][data-en-placeholder]').forEach((element) => {
      element.setAttribute('placeholder', element.dataset[`${language}Placeholder`]);
    });
  }

  function renderCollection() {
    $('#products').innerHTML = PRODUCTS.map((product) =>
      Components.ProductCard(product, PRODUCTS, ASSETS, PRICE, state.lang)
    ).join('');
  }

  function renderColorStories() {
    $('#colorGrid').innerHTML = PRODUCTS.map((product) =>
      Components.ColorStoryCard(product, ASSETS, state.lang)
    ).join('');
  }

  function renderCart() {
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = count * PRICE;

    $('#cartCount').textContent = count;
    $('#subtotal').textContent = Components.formatPrice(subtotal);
    $('#cartItems').innerHTML = state.cart.length
      ? state.cart.map((item) => Components.CartItem(item, ASSETS, PRICE, state.lang)).join('')
      : `<div class="px-2.5 py-[55px] text-center text-[13px] text-[#987f73]">${state.lang === 'en' ? 'Your bag is waiting for something lovely.' : 'ถุงช้อปปิ้งของคุณกำลังรอสิ่งน่ารัก ๆ อยู่'}</div>`;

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

  function restartHeroAutoplay() {
    clearInterval(state.heroTimer);
    state.heroTimer = setInterval(() => {
      setHeroSlide((state.slide + 1) % HERO_SLIDES.length);
    }, 6500);
  }

  function bindHeroDragging() {
    const hero = $('#home');

    hero.addEventListener('pointerdown', (event) => {
      if (event.target.closest('a, button')) return;
      state.dragStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
      hero.setPointerCapture(event.pointerId);
    });

    hero.addEventListener('pointerup', (event) => {
      if (!state.dragStart || state.dragStart.pointerId !== event.pointerId) return;
      const deltaX = event.clientX - state.dragStart.x;
      const deltaY = event.clientY - state.dragStart.y;
      state.dragStart = null;

      if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
      const next = (state.slide + (deltaX < 0 ? 1 : -1) + HERO_SLIDES.length) % HERO_SLIDES.length;
      setHeroSlide(next);
      restartHeroAutoplay();
    });

    hero.addEventListener('pointercancel', () => {
      state.dragStart = null;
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
      if (dotBtn) {
        setHeroSlide(Number(dotBtn.dataset.slide));
        restartHeroAutoplay();
        return;
      }

      const heroNavBtn = e.target.closest('[data-hero-nav]');
      if (heroNavBtn) {
        const direction = heroNavBtn.dataset.heroNav === 'next' ? 1 : -1;
        const nextSlide = (state.slide + direction + HERO_SLIDES.length) % HERO_SLIDES.length;
        setHeroSlide(nextSlide);
        restartHeroAutoplay();
        return;
      }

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
      $('#menuToggle').setAttribute('aria-expanded', String(!navlinks.classList.contains('hidden')));
    });

    document.querySelectorAll('#navlinks a').forEach((link) => {
      link.addEventListener('click', () => {
        const navlinks = $('#navlinks');
        navlinks.classList.add('hidden');
        navlinks.classList.remove('flex');
        $('#menuToggle').setAttribute('aria-expanded', 'false');
      });
    });

    $('#langToggle').addEventListener('click', () => {
      state.lang = state.lang === 'th' ? 'en' : 'th';
      applyLanguage();
      renderCollection();
      renderColorStories();
      renderCart();
      showToast(state.lang === 'en' ? 'Language changed to English' : 'เปลี่ยนภาษาเป็นไทยแล้ว');
    });
  }

  function init() {
    renderChrome();
    hydrateStaticAssets();
    setHeroSlide(0);
    restartHeroAutoplay();
    bindHeroDragging();
    renderCollection();
    renderColorStories();
    renderCart();
    bindGlobalEvents();
    bindControls();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
