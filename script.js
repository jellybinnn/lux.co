/**
 * Builds the circular lux.co emblem SVG.
 * @param {string} sizeClass
 * @returns {string}
 */
function createLuxEmblemSVG(sizeClass = 'w-11 h-11') {
  return `
    <svg viewBox="0 0 240 240" class="${sizeClass} shrink-0 select-none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="lux.co emblem">
      <circle cx="120" cy="120" r="112" stroke="#D4D4D4" stroke-width="2.5" />
      <circle cx="120" cy="120" r="105" stroke="#8B0000" stroke-width="1.5" />
      <text x="114" y="128" text-anchor="middle" fill="#FFFFFF" font-family="Inter, sans-serif" font-weight="600" font-size="44" letter-spacing="-1">lux.co</text>
      <text x="179" y="98" text-anchor="middle" fill="#FFFFFF" font-family="Inter, sans-serif" font-weight="500" font-size="13">R</text>
      <circle cx="179" cy="93.5" r="8.5" stroke="#8B0000" stroke-width="1.5" />
    </svg>
  `;
}

/**
 * Generates a clean, minimal technical silhouette card SVG for each bag entry.
 * Replace these with real product photos when ready.
 * @param {Object} product
 * @param {boolean} alternate
 * @returns {string}
 */
function buildBagCardSVG(product, alternate = false) {
  const bg = alternate ? '#000000' : '#0A0A0A';
  const swatchCount = product.colors.length;

  let bodyShape = '';
  switch (product.shape) {
    case 'saddle':
      bodyShape = `
        <path d="M120 112 C120 74, 280 74, 280 112" stroke="#D4D4D4" stroke-width="4" />
        <path d="M84 126 L316 126 L296 276 C266 296, 152 290, 96 226 Z" fill="#141414" stroke="#FFFFFF" stroke-width="1.6" />
        <path d="M114 146 L292 146 L276 244 L126 214 Z" stroke="#8B0000" stroke-width="1.2" stroke-dasharray="4 3" />
      `;
      break;
    case 'tote':
      bodyShape = `
        <path d="M136 128 L136 86 C136 72, 162 72, 162 86 L162 128" stroke="#D4D4D4" stroke-width="3" />
        <path d="M238 128 L238 86 C238 72, 264 72, 264 86 L264 128" stroke="#D4D4D4" stroke-width="3" />
        <path d="M86 128 L314 128 L294 304 L106 304 Z" fill="#141414" stroke="#FFFFFF" stroke-width="1.6" />
        <line x1="86" y1="154" x2="314" y2="154" stroke="#8B0000" stroke-width="1.2" />
      `;
      break;
    case 'sling':
      bodyShape = `
        <path d="M118 118 C118 68, 282 68, 282 118" stroke="#8B0000" stroke-width="2.5" stroke-dasharray="5 3" />
        <rect x="92" y="122" width="216" height="156" fill="#141414" stroke="#FFFFFF" stroke-width="1.6" />
        <line x1="92" y1="176" x2="308" y2="176" stroke="#D4D4D4" stroke-width="1.2" />
      `;
      break;
    case 'dome':
      bodyShape = `
        <path d="M148 134 C148 84, 252 84, 252 134" stroke="#D4D4D4" stroke-width="3.5" />
        <path d="M98 288 L98 202 C98 148, 142 130, 200 130 C258 130, 302 148, 302 202 L302 288 Z" fill="#141414" stroke="#FFFFFF" stroke-width="1.6" />
        <line x1="98" y1="264" x2="302" y2="264" stroke="#8B0000" stroke-width="1.2" />
      `;
      break;
    case 'mini':
    default:
      bodyShape = `
        <path d="M138 132 C138 86, 262 86, 262 132" stroke="#D4D4D4" stroke-width="3" />
        <rect x="104" y="134" width="192" height="142" fill="#141414" stroke="#FFFFFF" stroke-width="1.6" />
        <rect x="176" y="168" width="48" height="22" stroke="#8B0000" stroke-width="1.3" />
      `;
      break;
  }

  return `
    <svg viewBox="0 0 400 440" class="w-full h-full object-cover" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="440" fill="${bg}" />
      <rect x="28" y="28" width="344" height="384" stroke="#262626" stroke-width="1" />
      <text x="46" y="54" fill="#A3A3A3" font-family="Inter, sans-serif" font-size="10" letter-spacing="2.2">${product.sku}</text>
      <text x="354" y="54" text-anchor="end" fill="#8B0000" font-family="Inter, sans-serif" font-size="10" letter-spacing="2">${swatchCount} ${swatchCount === 1 ? 'COLOR' : 'COLORS'}</text>
      ${bodyShape}
      <line x1="46" y1="342" x2="354" y2="342" stroke="#262626" stroke-width="1" />
      <text x="200" y="368" text-anchor="middle" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="10" letter-spacing="2.2">${product.shortTag}</text>
      <text x="200" y="390" text-anchor="middle" fill="#A3A3A3" font-family="Inter, sans-serif" font-size="9" letter-spacing="1.6">${product.colors.join(' • ')}</text>
    </svg>
  `;
}

/**
 * 10 bags from the Facebook page list.
 * Prices are placeholder amounts in PHP (₱) — update as needed.
 */
const PRODUCTS = [
  {
    id: 'dior-classic-saddle',
    sku: 'LX-01',
    name: 'Dior Classic Saddle Bag',
    category: 'SADDLES & SLINGS',
    shape: 'saddle',
    shortTag: 'CLASSIC SADDLE SILHOUETTE',
    price: 18500,
    colors: ['Classic Finish'],
    description: 'Asymmetrical saddle profile with a front flap and single carry strap for shoulder or handheld wear.'
  },
  {
    id: 'goyard-sling-retro-saddle',
    sku: 'LX-02',
    name: 'GOYARD Sling Bag Retro Saddle',
    category: 'SADDLES & SLINGS',
    shape: 'sling',
    shortTag: 'RETRO SADDLE SLING',
    price: 14500,
    colors: ['Retro Finish'],
    description: 'Compact retro saddle sling built for hands-free daily carry with easy access to essentials.'
  },
  {
    id: 'mk-monogram-tote',
    sku: 'LX-03',
    name: 'Michael Kors Monogram Tote Bag',
    category: 'TOTES',
    shape: 'tote',
    shortTag: 'MONOGRAM TOTE',
    price: 11800,
    colors: ['Pink', 'Brown', 'Black'],
    description: 'Structured monogram tote with twin shoulder straps and roomy interior space for work or errands.'
  },
  {
    id: 'mlb-sling-shoulder',
    sku: 'LX-04',
    name: 'MLB Sling Bags & Shoulder Bag',
    category: 'HOBOS & CROSSBODY',
    shape: 'sling',
    shortTag: 'SLING & SHOULDER STYLES',
    price: 6800,
    colors: ['Black', 'Cream'],
    description: 'Sport-inspired sling and shoulder bag options in Black and Cream for casual daily rotation.'
  },
  {
    id: 'lv-alma-bb',
    sku: 'LX-05',
    name: 'Louis Vuitton Alma BB',
    category: 'SHOULDER & MINI',
    shape: 'dome',
    shortTag: 'ALMA BB DOME',
    price: 16900,
    colors: ['White', 'Tan', 'Black', 'Pink'],
    description: 'Compact domed silhouette with top handles and versatile styling across White, Tan, Black, and Pink.'
  },
  {
    id: 'goyard-mini-anjou',
    sku: 'LX-06',
    name: 'GOYARD Mini Anjou',
    category: 'SHOULDER & MINI',
    shape: 'mini',
    shortTag: 'MINI ANJOU',
    price: 15200,
    colors: ['Burgundy', 'Pink', 'Gray', 'White', 'Black', 'Green', 'Black&Tan'],
    description: 'Small-scale Anjou bag available in seven colorways: Burgundy, Pink, Gray, White, Black, Green, and Black&Tan.'
  },
  {
    id: 'goyard-classic-tote',
    sku: 'LX-07',
    name: 'GOYARD Classic Tote',
    category: 'TOTES',
    shape: 'tote',
    shortTag: 'CLASSIC OPEN TOTE',
    price: 16400,
    colors: ['Pink', 'Red', 'Black', 'Brown', 'White', 'Dirty White', 'Gray', 'Green'],
    description: 'Lightweight open tote offered in eight colorways, from Pink, Red, and Black to Dirty White, Gray, and Green.'
  },
  {
    id: 'ysl-shoulder-bag',
    sku: 'LX-08',
    name: 'YSL Shoulder Bag',
    category: 'SHOULDER & MINI',
    shape: 'mini',
    shortTag: 'SHOULDER BAG',
    price: 17500,
    colors: ['Cream', 'Black Embossed', 'Black'],
    description: 'Clean shoulder bag silhouette available in Cream, Black Embossed, and smooth Black.'
  },
  {
    id: 'guess-sling-bag',
    sku: 'LX-09',
    name: 'Guess Sling Bag',
    category: 'SADDLES & SLINGS',
    shape: 'sling',
    shortTag: 'EVERYDAY SLING',
    price: 5400,
    colors: ['Gray', 'Cream', 'Tan', 'Black'],
    description: 'Easy everyday sling in Gray, Cream, Tan, and Black for light carry and quick trips.'
  },
  {
    id: 'coach-mini-bag',
    sku: 'LX-10',
    name: 'Coach Mini Bag',
    category: 'HOBOS & CROSSBODY',
    shape: 'mini',
    shortTag: 'MINI BAG',
    price: 8900,
    colors: ['Cream', 'Tan', 'Black', 'Brown'],
    description: 'Compact mini bag in Cream, Tan, Black, and Brown sized for phone, cardholder, and small items.'
  }
];

let state = {
  category: 'ALL',
  search: '',
  sort: 'featured',
  cart: [],
  quickViewId: null,
  quickViewColor: null
};

function formatPrice(amount) {
  return '₱' + Number(amount).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function scrollToCatalog() {
  const el = document.getElementById('catalog');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function focusSearch() {
  const input = document.getElementById('search-input');
  if (input) {
    input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    input.focus();
  }
}

function isMobileViewport() {
  return window.matchMedia('(max-width: 767px)').matches || navigator.maxTouchPoints > 0 && window.innerWidth < 768;
}

function initMobileOverlay() {
  const overlay = document.getElementById('mobile-overlay');
  const emblemSlot = document.getElementById('mobile-overlay-emblem');
  if (!overlay || !isMobileViewport()) return;

  try {
    if (sessionStorage.getItem('lux_mobile_overlay_closed') === '1') return;
  } catch (e) {
    // Ignore storage access errors
  }

  if (emblemSlot) {
    emblemSlot.innerHTML = createLuxEmblemSVG('w-12 h-12');
  }

  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function dismissMobileOverlay() {
  const overlay = document.getElementById('mobile-overlay');
  if (overlay) {
    overlay.classList.add('hidden');
  }
  document.body.style.overflow = '';
  try {
    sessionStorage.setItem('lux_mobile_overlay_closed', '1');
  } catch (e) {
    // Ignore storage access errors
  }
}

function getFilteredProducts() {
  const term = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((item) => {
    const matchesCat = state.category === 'ALL' || item.category === state.category;
    const matchesSearch =
      !term ||
      item.name.toLowerCase().includes(term) ||
      item.category.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term) ||
      item.colors.some((c) => c.toLowerCase().includes(term));
    return matchesCat && matchesSearch;
  });

  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === 'name-asc') {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  }

  return list;
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  const countLabel = document.getElementById('product-count-label');
  const emptyState = document.getElementById('empty-state');
  const heading = document.getElementById('catalog-heading');

  const filtered = getFilteredProducts();

  heading.textContent = state.category === 'ALL' ? 'ALL BAGS' : state.category;
  countLabel.textContent = `SHOWING ${filtered.length} OF ${PRODUCTS.length} BAGS`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    grid.classList.add('hidden');
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  grid.classList.remove('hidden');

  grid.innerHTML = filtered
    .map((product) => {
      const primarySvg = buildBagCardSVG(product, false);
      const secondarySvg = buildBagCardSVG(product, true);
      const colorSummary = product.colors.join(', ');

      return `
        <article class="product-card bg-matte border-r border-b border-hairline flex flex-col justify-between">
          <div>
            <div onclick="toggleCardPreview(this)" class="relative aspect-[10/11] bg-obsidian border-b border-hairline overflow-hidden cursor-pointer touch-target">
              <div class="img-primary absolute inset-0">${primarySvg}</div>
              <div class="img-secondary absolute inset-0 opacity-0">${secondarySvg}</div>
            </div>

            <div class="p-4 space-y-2">
              <div class="flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-silver">
                <span>${product.category}</span>
                <span class="text-crimson font-medium">${product.sku}</span>
              </div>
              <h3 class="text-sm font-medium tracking-[0.04em] text-crisp leading-snug">
                ${product.name}
              </h3>
              <p class="text-[11px] text-silver leading-snug">
                <span class="text-crisp">Colors:</span> ${colorSummary}
              </p>
              <p class="text-xs text-silver font-light leading-relaxed line-clamp-2">
                ${product.description}
              </p>
            </div>
          </div>

          <div class="px-4 pb-4 pt-2 space-y-3">
            <div class="text-sm font-medium tracking-[0.06em] text-crisp border-t border-crimson pt-3">
              ${formatPrice(product.price)}
            </div>
            <div class="grid grid-cols-2 gap-2">
              <button
                type="button"
                onclick="openQuickView('${product.id}')"
                class="border border-hairline hover:border-crimson text-silver hover:text-crisp text-[11px] tracking-[0.15em] uppercase min-h-[42px] touch-target"
              >
                DETAILS
              </button>
              <button
                type="button"
                onclick="addToCart('${product.id}', '${product.colors[0]}')"
                class="bg-crimson text-crisp border border-crimson hover:bg-crimsonDark hover:border-crimsonDark text-[11px] font-medium tracking-[0.15em] uppercase min-h-[42px] touch-target"
              >
                ADD TO BAG
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function toggleCardPreview(el) {
  const card = el.closest('.product-card');
  if (card) {
    card.classList.toggle('is-tapped');
  }
}

function updateFilterButtons() {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    const isActive = btn.dataset.filter === state.category;
    btn.className = isActive
      ? 'filter-btn shrink-0 bg-crimson text-crisp border border-crimson text-[11px] tracking-[0.16em] uppercase px-3.5 min-h-[42px] font-medium'
      : 'filter-btn shrink-0 bg-matte text-silver border border-hairline hover:border-crimson hover:text-crisp text-[11px] tracking-[0.16em] uppercase px-3.5 min-h-[42px]';
  });
}

function filterCategory(category) {
  state.category = category;
  updateFilterButtons();
  renderProducts();
}

function applySort(sortValue) {
  state.sort = sortValue;
  renderProducts();
}

function handleSearch(value) {
  state.search = value;
  renderProducts();
}

function clearSearch() {
  state.search = '';
  const input = document.getElementById('search-input');
  if (input) input.value = '';
  renderProducts();
}

function resetFilters() {
  state.category = 'ALL';
  state.search = '';
  state.sort = 'featured';
  const input = document.getElementById('search-input');
  const sortSelect = document.getElementById('sort-select');
  if (input) input.value = '';
  if (sortSelect) sortSelect.value = 'featured';
  updateFilterButtons();
  renderProducts();
}

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.quickViewId = product.id;
  state.quickViewColor = product.colors[0];

  document.getElementById('qv-sku').textContent = `${product.sku} • ${product.colors.length} ${product.colors.length === 1 ? 'COLORWAY' : 'COLORWAYS'}`;
  document.getElementById('qv-category').textContent = product.category;
  document.getElementById('qv-title').textContent = product.name;
  document.getElementById('qv-price').textContent = formatPrice(product.price);
  document.getElementById('qv-description').textContent = product.description;
  document.getElementById('qv-image-box').innerHTML = `
    <div class="w-full max-w-[280px] aspect-[10/11] border border-hairline">
      ${buildBagCardSVG(product, false)}
    </div>
  `;

  renderQuickViewColors(product);

  const addBtn = document.getElementById('qv-add-btn');
  addBtn.onclick = () => {
    addToCart(product.id, state.quickViewColor);
    closeQuickView();
    openCart();
  };

  document.getElementById('quick-view-modal').classList.remove('hidden');
}

function renderQuickViewColors(product) {
  const container = document.getElementById('qv-colors');
  container.innerHTML = product.colors
    .map((color) => {
      const active = color === state.quickViewColor;
      const cls = active
        ? 'bg-crimson text-crisp border-crimson font-medium'
        : 'bg-matte text-silver border-hairline hover:border-crimson hover:text-crisp';
      const escapedColor = color.replace(/'/g, "\\'");
      return `
        <button
          type="button"
          onclick="selectQuickViewColor('${product.id}', '${escapedColor}')"
          class="border text-[11px] tracking-[0.14em] uppercase px-3 py-2 ${cls}"
        >
          ${color}
        </button>
      `;
    })
    .join('');
}

function selectQuickViewColor(productId, color) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.quickViewColor = color;
  renderQuickViewColors(product);
}

function closeQuickView() {
  document.getElementById('quick-view-modal').classList.add('hidden');
  state.quickViewId = null;
}

function addToCart(productId, color) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId && item.color === color);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      color,
      qty: 1
    });
  }

  updateCartUI();
}

function changeCartQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  }
  updateCartUI();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const heroCount = document.getElementById('hero-cart-count');
  if (heroCount) heroCount.textContent = totalItems;

  const mobileBarCount = document.getElementById('mobile-bar-cart-count');
  if (mobileBarCount) mobileBarCount.textContent = totalItems;

  document.getElementById('cart-drawer-subtitle').textContent =
    `${totalItems} ${totalItems === 1 ? 'BAG' : 'BAGS'} SELECTED`;
  document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);

  const checkoutBtn = document.getElementById('checkout-btn');
  checkoutBtn.disabled = state.cart.length === 0;

  const container = document.getElementById('cart-items-container');
  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="border border-hairline bg-obsidian p-8 text-center space-y-2">
        <p class="text-xs tracking-[0.16em] uppercase text-silver">YOUR BAG IS EMPTY</p>
        <p class="text-xs text-silver font-light">Add a bag or open DETAILS to pick a colorway first.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.cart
    .map((item, idx) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      const thumbSvg = product ? buildBagCardSVG(product, false) : '';
      return `
        <div class="border border-hairline bg-obsidian p-4 flex gap-4 items-center">
          <div class="w-16 h-20 border border-hairline shrink-0 overflow-hidden">
            ${thumbSvg}
          </div>
          <div class="flex-1 min-w-0 space-y-1">
            <h4 class="text-xs font-medium tracking-[0.06em] text-crisp truncate">${item.name}</h4>
            <p class="text-[10px] tracking-[0.14em] uppercase text-crimson">COLOR: ${item.color}</p>
            <p class="text-xs text-crisp font-medium">${formatPrice(item.price * item.qty)}</p>
            <div class="flex items-center gap-2 pt-1">
              <button
                type="button"
                onclick="changeCartQty(${idx}, -1)"
                class="min-w-[38px] min-h-[38px] border border-hairline hover:border-crisp text-crisp text-sm touch-target"
                aria-label="Decrease quantity"
              >-</button>
              <span class="text-xs tracking-[0.14em] px-1.5">${item.qty}</span>
              <button
                type="button"
                onclick="changeCartQty(${idx}, 1)"
                class="min-w-[38px] min-h-[38px] border border-hairline hover:border-crisp text-crisp text-sm touch-target"
                aria-label="Increase quantity"
              >+</button>
              <button
                type="button"
                onclick="removeCartItem(${idx})"
                class="ml-auto min-h-[38px] px-2 text-[10px] tracking-[0.14em] uppercase text-silver hover:text-crisp underline touch-target"
              >
                REMOVE
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

function openCart() {
  document.getElementById('checkout-confirmation').classList.add('hidden');
  document.getElementById('cart-drawer').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-drawer').classList.add('hidden');
  document.body.style.overflow = '';
}

function checkoutOrder() {
  if (state.cart.length === 0) return;
  const total = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  state.cart = [];
  updateCartUI();

  const msg = document.getElementById('checkout-confirmation');
  msg.textContent = `LIST PREPARED (${count} ${count === 1 ? 'BAG' : 'BAGS'} • ${formatPrice(total)}). MESSAGE THE PAGE WITH YOUR SELECTED COLORWAYS TO CONFIRM AVAILABILITY.`;
  msg.classList.remove('hidden');
}

function handleNewsletterSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('newsletter-email');
  const feedback = document.getElementById('newsletter-feedback');
  if (!input.value.trim()) return;

  feedback.textContent = `SAVED ${input.value.trim().toUpperCase()} FOR RESTOCK UPDATES.`;
  feedback.classList.remove('hidden');
  input.value = '';
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('hero-emblem').innerHTML = createLuxEmblemSVG('w-12 h-12 sm:w-14 sm:h-14');
  document.getElementById('footer-emblem').innerHTML = createLuxEmblemSVG('w-14 h-14');
  renderProducts();
  updateCartUI();
  initMobileOverlay();

  const cartPanel = document.getElementById('cart-drawer-panel');
  let touchStartX = 0;
  let touchStartY = 0;

  if (cartPanel) {
    cartPanel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    cartPanel.addEventListener('touchend', (e) => {
      const deltaX = e.changedTouches[0].screenX - touchStartX;
      const deltaY = Math.abs(e.changedTouches[0].screenY - touchStartY);
      if (deltaX > 70 && deltaY < 50) {
        closeCart();
      }
    }, { passive: true });
  }
});