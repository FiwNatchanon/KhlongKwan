/**
 * Pure Tailwind HTML template components for repeatable UI blocks.
 */
window.KhlongkwanComponents = {
  /** Format numeric THB currency. */
  formatPrice(amount) {
    return '฿' + amount.toLocaleString('en-US');
  },

  /** Render one signature collection product card. */
  ProductCard(product, allProducts, assets, price) {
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
          >QUICK VIEW +</button>
        </div>
        <h3 class="mt-[17px] mb-[3px] font-serif text-[20px] italic text-burgundy md:text-[23px]">${product.name}</h3>
        <div class="text-[10px] tracking-[0.1em] text-[#8d786b]">${product.color}</div>
        <div class="my-2.5 flex gap-[7px]">${swatches}</div>
        <div class="mt-[9px] mb-3 text-[13px]">${this.formatPrice(price)}</div>
        <button
          class="w-full border border-burgundy bg-transparent p-[11px] text-[10px] tracking-[0.1em] text-burgundy transition-colors duration-200 hover:bg-burgundy hover:text-white"
          type="button"
          data-add="${product.id}"
        >ADD TO BAG +</button>
      </article>
    `;
  },

  /** Render one color personality card. */
  ColorStoryCard(product, assets) {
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
          <p class="mt-[7px] mb-0 text-[10px] leading-[1.75] text-white md:text-[11px]">${product.colorStory}</p>
        </div>
      </div>
    `;
  },

  /** Render one shopping bag line item. */
  CartItem(item, assets, price) {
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
          >Remove</button>
        </div>
      </div>
    `;
  }
};
