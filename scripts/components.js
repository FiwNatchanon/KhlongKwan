/**
 * Pure Tailwind HTML template components for repeatable UI blocks.
 */
const NAV_LINKS = [
  { href: '#story', th: 'เรื่องราวของเรา', en: 'OUR STORY' },
  { href: '#collection', th: 'คอลเลกชัน', en: 'COLLECTION' },
  { href: '#colors', th: 'เรื่องราวของสี', en: 'COLOR STORIES' },
  { href: '#quiz', th: 'ค้นหาสีของคุณ', en: 'FIND YOUR COLOR' },
  { href: '#lookbook', th: 'ลุคบุ๊ก', en: 'LOOKBOOK' },
  { href: '#craft', th: 'งานฝีมือ', en: 'CRAFT' },
  { href: '#contact', th: 'ติดต่อเรา', en: 'CONTACT' }
];

const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://instagram.com/', image: './asset/ปุ่ม/IG-BTN.png' },
  { name: 'Facebook', href: 'https://facebook.com/', image: './asset/ปุ่ม/Facebook-BTN.png' },
  { name: 'TikTok', href: 'https://www.tiktok.com/', image: './asset/ปุ่ม/Tiktok-BTN.png' }
];

window.KhlongkwanComponents = {
  /** Render the responsive site header and navigation from NAV_LINKS. */
  Navbar() {
    const links = NAV_LINKS.map(({ href, th, en }) => `
      <a class="text-[12px] tracking-[0.08em] text-brown no-underline transition-colors duration-200 hover:text-burgundy md:text-[9px] lg:text-[11px]" href="${href}" data-th="${th}" data-en="${en}">${th}</a>
    `).join('');

    return `
      <header class="sticky top-0 z-20 flex h-[70px] items-center justify-between border-b border-line bg-ivory/95 px-[18px] backdrop-blur-md md:h-[82px] md:px-[5vw]">
        <a class="inline-flex shrink-0 items-center no-underline" href="#home" aria-label="Khlongkwan Home">
          <img src="./asset/logo.png" alt="Khlongkwan — คล้องขวัญ" class="block h-[52px] w-auto object-contain md:h-[64px]">
        </a>
        <nav class="absolute left-0 right-0 top-full z-30 hidden flex-col gap-6 border-b border-line bg-ivory p-[22px] md:static md:flex md:flex-row md:items-center md:gap-3 md:border-b-0 md:bg-transparent md:p-0 lg:gap-6" id="navlinks" aria-label="Primary navigation">
          ${links}
        </nav>
        <div class="flex items-center gap-[15px]">
          <button class="relative border-0 bg-transparent text-[18px] text-burgundy" id="langToggle" type="button" title="Switch language" aria-label="Switch language">TH/EN</button>
          <button class="relative inline-grid h-[34px] w-[34px] place-items-center rounded-full border-0 bg-transparent text-[18px] text-burgundy transition duration-300 ease-spring hover:-translate-y-px hover:scale-[1.08] hover:bg-burgundy/[0.07] active:scale-[0.92] active:duration-100" id="cartOpen" type="button" aria-label="Shopping bag" data-th-aria="ถุงช้อปปิ้ง" data-en-aria="Shopping bag">
            ♧<span class="absolute -right-[9px] -top-[7px] grid h-4 w-4 place-items-center rounded-full bg-burgundy font-thai text-[9px] text-white transition-transform duration-300 ease-spring" id="cartCount">0</span>
          </button>
          <button class="relative block border-0 bg-transparent text-[22px] leading-none text-burgundy md:hidden" id="menuToggle" type="button" aria-label="เปิดเมนู" data-th-aria="เปิดเมนู" data-en-aria="Open menu" aria-expanded="false">☰</button>
        </div>
      </header>
    `;
  },

  /** Render the shared site footer. */
  Footer() {
    return `
      <footer class="flex flex-col items-center gap-6 bg-[#382a28] px-[7vw] py-[42px] text-center text-[#e9d8ce] xl:flex-row xl:justify-between xl:gap-5">
        <a class="inline-flex shrink-0 items-center rounded-xl px-4 py-3 no-underline" href="#home" aria-label="Khlongkwan Home">
          <img src="./asset/logo-w.png" alt="Khlongkwan — คล้องขวัญ" class="block h-[80px] w-auto object-contain md:h-[90px]">
        </a>
        <div class="flex flex-col items-center gap-3">
          <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px]">
            <a class="text-[#f0d9d1] no-underline transition-colors hover:text-white" href="tel:+6620000000">Tel: +66 2 000 0000</a>
            <a class="text-[#f0d9d1] no-underline transition-colors hover:text-white" href="mailto:hello@khlongkwan.com">Email: hello@khlongkwan.com</a>
          </div>
          <p class="text-[13px] tracking-[0.08em] xl:whitespace-nowrap">BEYOND BEAUTY, BEYOND COLORS. · © 2026 KHLONGKWAN</p>
        </div>
        <a class="text-[15px] tracking-[0.08em] text-[#f0d9d1] no-underline transition-colors duration-200 hover:text-white" href="#home" data-th="กลับขึ้นด้านบน ↑" data-en="BACK TO TOP ↑">กลับขึ้นด้านบน ↑</a>
      </footer>
    `;
  },

  /** Render repeated social buttons from one shared template. */
  SocialLinks() {
    const buttonClass = 'relative inline-flex h-[52px] w-[200px] items-center justify-center overflow-hidden no-underline drop-shadow-[0_5px_10px_rgba(73,58,53,0.14)] transition duration-[380ms] ease-spring will-change-transform hover:-translate-y-[9px] hover:scale-[1.09] hover:brightness-[1.03] hover:drop-shadow-[0_16px_24px_rgba(121,44,67,0.26)] focus-visible:-translate-y-[9px] focus-visible:scale-[1.09] focus-visible:outline-none focus-visible:brightness-[1.03] focus-visible:drop-shadow-[0_16px_24px_rgba(121,44,67,0.26)] active:-translate-y-[3px] active:scale-[1.03] active:duration-100 md:h-[58px] md:w-[222px]';
    return SOCIAL_LINKS.map(({ name, href, image }) => `
      <a class="${buttonClass}" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${name}">
        <img src="${image}" alt="${name}" class="pointer-events-none block h-auto w-[121.6%] max-w-none shrink-0">
      </a>
    `).join('');
  },

  /** Format numeric THB currency. */
  formatPrice(amount) {
    return '฿' + amount.toLocaleString('en-US');
  },

  /** Render one signature collection product card. */
  ProductCard(product, allProducts, assets, price, lang = 'th') {
    const english = lang === 'en';
    const swatches = allProducts
      .map(
        (swatch) => `
          <button
            type="button"
            class="h-[17px] w-[17px] rounded-full border border-[#cdbfb1] p-0 ${
              swatch.id === product.id
                ? 'outline outline-1 outline-offset-[3px] outline-burgundy'
                : ''
            }"
            style="background:${swatch.hex}"
            title="${swatch.name}"
            aria-label="${swatch.name}"
            data-swatch="${swatch.id}"
          ></button>`
      )
      .join('');

    return `
      <article class="group min-w-0">
        <div
          class="relative aspect-[0.78] cursor-zoom-in overflow-hidden bg-[#f1e7df]"
          data-open="${product.id}"
        >
          <img
            src="${assets[product.image]}"
            alt="${product.name}"
            class="h-full w-full object-contain p-3 transition-transform duration-[600ms] group-hover:scale-[1.045]"
          >
          <button
            class="absolute bottom-3 left-3 right-3 border-0 bg-ivory/95 p-2.5 text-[10px] tracking-[0.12em] text-burgundy opacity-100 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100"
            type="button"
            data-open="${product.id}"
          >${english ? 'QUICK VIEW +' : 'ดูสินค้า +'}</button>
        </div>
        <h3 class="mt-[17px] mb-[3px] font-serif text-[20px] italic text-burgundy md:text-[23px]">${product.name}</h3>
        <div class="text-[10px] tracking-[0.1em] text-[#8d786b]">${english ? product.colorEn || product.color : product.color}</div>
        <div class="my-2.5 flex gap-[7px]">${swatches}</div>
        <div class="mt-[9px] mb-3 text-[13px]">${this.formatPrice(price)}</div>
        <button
          class="w-full border border-burgundy bg-transparent p-[11px] text-[10px] tracking-[0.1em] text-burgundy transition-colors duration-200 hover:bg-burgundy hover:text-white"
          type="button"
          data-add="${product.id}"
        >${english ? 'ADD TO BAG +' : 'เพิ่มลงถุง +'}</button>
      </article>
    `;
  },

  /** Render one color personality card. */
  ColorStoryCard(product, assets, lang = 'th') {
    return `
      <div
        class="group relative aspect-[0.76] cursor-pointer overflow-hidden bg-[#e8ded5] last:col-span-2 md:last:col-span-1"
        data-open="${product.id}"
      >
        <img
          src="${assets[product.storyImage]}"
          alt="${product.name} color story"
          class="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        >
        <div class="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgba(40,20,20,0.78))] px-[10px] pb-3 pt-[30px] text-white md:px-[15px] md:pb-4 md:pt-[42px]">
          <span class="block font-serif text-[17px] italic text-white md:text-[20px]">${product.name}</span>
          <p class="mt-[7px] mb-0 text-[10px] leading-[1.75] text-white md:text-[11px]">${lang === 'en' ? product.colorStoryEn || product.colorStory : product.colorStory}</p>
        </div>
      </div>
    `;
  },

  /** Render one shopping bag line item. */
  CartItem(item, assets, price, lang = 'th') {
    return `
      <div class="grid grid-cols-[75px_1fr_auto] items-center gap-[13px] border-b border-line py-[18px]">
        <img src="${assets[item.image]}" alt="${item.name}" class="h-[90px] w-[75px] object-cover">
        <div>
          <strong class="font-serif text-[18px] italic text-burgundy">${item.name}</strong>
          <small class="my-1 block text-[10px]">${item.color}</small>
          <div class="mt-2 flex items-center gap-2.5">
            <button
              class="h-[23px] w-[23px] border border-line bg-transparent text-burgundy"
              type="button"
              data-qty="${item.id}"
              data-delta="-1"
              aria-label="Decrease quantity"
            >−</button>
            <span>${item.qty}</span>
            <button
              class="h-[23px] w-[23px] border border-line bg-transparent text-burgundy"
              type="button"
              data-qty="${item.id}"
              data-delta="1"
              aria-label="Increase quantity"
            >+</button>
          </div>
        </div>
        <div class="text-right">
          <b>${this.formatPrice(item.qty * price)}</b>
          <button
            class="mt-1 block border-0 bg-transparent p-0 text-[11px] text-[#9b7773]"
            type="button"
            data-remove="${item.id}"
            >${lang === 'en' ? 'Remove' : 'ลบ'}</button>
        </div>
      </div>
    `;
  }
};
