/* ═══════════════════════════════════════════════════════════
   SOLE — JavaScript: Interactions, Animations & Ecommerce
═══════════════════════════════════════════════════════════ */

// ── UTILITIES ──
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const on = (el, ev, fn) => el?.addEventListener(ev, fn);

// ── PRODUCT DATA ──
const products = {
  1: { name: "SOLE Phantom", price: 189, tag: "Lifestyle", story: "Silence the noise, amplify the movement.", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=85", sizes: ["6", "7", "8", "9", "10", "10.5", "11", "12", "13", "14"], rating: "4.9", reviews: 342, desc: "The Phantom redefines what a lifestyle sneaker can be. Constructed from full-grain leather with a hand-stitched upper, it marries old-world craftsmanship with new-world intention. The Phantom’s Ultra-Flex™ sole adapts to your stride, while Breathe-Mesh™ lining keeps your foot cool and dry." },
  2: { name: "SOLE Velocity X", price: 219, tag: "Running", story: "The road is the canvas. You are the artist.", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=85", sizes: ["6", "7", "8", "9", "10", "11", "12", "13"], rating: "4.8", reviews: 218, desc: "Engineered for the runner who refuses to slow down. The Velocity X features our patented AeroBoost™ foam midsole, delivering 40% more energy return per stride. With a featherweight mesh upper and aerodynamic silhouette, this is the shoe you lace up before you chase your personal best." },
  3: { name: "SOLE Eclipse", price: 349, tag: "Limited", story: "Only 200 pairs. Own a piece of history.", img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=85", sizes: ["7", "8", "9", "10", "11", "12"], rating: "5.0", reviews: 97, desc: "The Eclipse is a collector’s piece — 200 pairs, each hand-numbered. Born from a collaboration with three independent artists across Tokyo, Lagos, and Buenos Aires, the Eclipse’s design tells a story about global creative unity. When they’re gone, they’re gone." },
  4: { name: "SOLE Dusk", price: 159, tag: "Lifestyle", story: "From golden hour to midnight tales.", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&auto=format&fit=crop&q=85", sizes: ["5", "6", "7", "8", "9", "10", "11", "12"], rating: "4.6", reviews: 156, desc: "Day to night, the Dusk transitions effortlessly. Light enough for a gallery opening, supportive enough for a festival. The Dusk features our CloudStep™ insole — a memory foam layer that molds to your foot within the first 48 hours of wear." },
  5: { name: "SOLE Apex Pro", price: 249, tag: "Running", story: "Built for those who run toward something.", img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&auto=format&fit=crop&q=85", sizes: ["6", "7", "8", "9", "10", "11", "12", "13", "14"], rating: "4.9", reviews: 489, desc: "The performance flagship. The Apex Pro is what happens when elite athletes co-design a shoe from the ground up. Triple-density midsole cushioning, carbon fiber heel plate, and reactive knit upper work in concert to make every run feel like your best run." },
  6: { name: "SOLE Noir", price: 419, tag: "Limited", story: "In collaboration with artist Mara Chen.", img: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=600&auto=format&fit=crop&q=85", sizes: ["7", "8", "9", "10", "11", "12"], rating: "5.0", reviews: 64, desc: "Mara Chen’s brushstrokes, reimagined in leather. The Noir is a wearable canvas — each pair of the 200 features hand-applied ink detailing unique to that specific pair. Come with a certificate of authenticity and a signed print from the artist." },
  7: { name: "SOLE Stride Elite", price: 279, tag: "Running", story: "When endurance meets elegance on the track.", img: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&auto=format&fit=crop&q=85", sizes: ["6", "7", "8", "9", "10", "11", "12", "13"], rating: "4.9", reviews: 174, desc: "Born for podiums and pavements alike. The Stride Elite features a carbon-weave heel counter for stability at high cadence, paired with a breathable HydroShield™ upper that repels light rain without sacrificing airflow. Whether it's a track PB or a Sunday long run, this is your secret weapon." },
  8: { name: "SOLE Reverie", price: 175, tag: "Lifestyle", story: "Dream in motion. Style without limits.", img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&auto=format&fit=crop&q=85", sizes: ["5", "6", "7", "8", "9", "10", "11", "12"], rating: "4.9", reviews: 301, desc: "The Reverie is our love letter to the dreamers. Soft suede panelling meets a cushioned cork-foam midsole, creating a shoe that's as comfortable at a rooftop party as it is on a weekend market stroll. The Reverie doesn't follow trends — it starts them." },
  9: { name: "SOLE Genesis", price: 389, tag: "Limited", story: "The origin of something legendary.", img: "https://images.unsplash.com/photo-1556906781-9a412961a28d?w=600&auto=format&fit=crop&q=85", sizes: ["7", "8", "9", "10", "11", "12"], rating: "5.0", reviews: 48, desc: "Before there was SOLE, there was an idea. The Genesis is that idea, made physical. Each pair in the 200-piece run is numbered and comes with an archival booklet tracing the brand’s origin story. Obsessively crafted, philosophically intentional, and guaranteed to outlast every trend that follows." },
};

// ── STATE ──
const state = { cart: [], wishlist: new Set(), currentSlide: 0 };

// ══════════════════════════════════════════════
// LOADER
// ══════════════════════════════════════════════
(function initLoader() {
  const loader = $('#loader');
  const pro = $('#loaderProgress');
  let p = 0;
  const tick = setInterval(() => {
    p += Math.random() * 18;
    if (p >= 100) { p = 100; clearInterval(tick); }
    pro.style.width = p + '%';
  }, 90);
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      animateStats();
    }, 700);
  });
  // Fallback if load event doesn't fire quickly
  setTimeout(() => {
    if (!loader.classList.contains('hidden')) {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      animateStats();
    }
  }, 2800);
})();

// custom cursor removed — using default browser cursor


// ══════════════════════════════════════════════
// NAVBAR SCROLL
// ══════════════════════════════════════════════
(function initNavbar() {
  const nav = $('#navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });
  // Hamburger
  const hamburger = $('#hamburger');
  const navLinks = $('#navLinks');
  on(hamburger, 'click', () => {
    navLinks.classList.toggle('open');
  });
  on(navLinks, 'click', e => {
    if (e.target.classList.contains('nav-link')) {
      navLinks.classList.remove('open');
    }
  });
})();

// native reveal replaced by gsap

// ══════════════════════════════════════════════
// PARALLAX (craft section)
// ══════════════════════════════════════════════
(function initParallax() {
  const section = $('.craft-section');
  const bg = $('#craftParallax');
  if (!section || !bg) return;
  window.addEventListener('scroll', () => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const pct = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      bg.querySelector('.craft-bg-img').style.transform = `scale(1.15) translateY(${(pct - 0.5) * 60}px)`;
    }
  });
})();

// ── HERO SHOE: no parallax tilt (stable image) ──
(function initHeroStable() {
  // image is static — no mouse tilt applied
})();

// ══════════════════════════════════════════════
// COUNTER ANIMATION
// ══════════════════════════════════════════════
function animateStats() {
  $$('[data-target]').forEach(el => {
    const target = +el.dataset.target;
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.round(current);
      if (current >= target) clearInterval(timer);
    }, 20);
  });
}

// ══════════════════════════════════════════════
// FILTER BAR
// ══════════════════════════════════════════════
(function initFilter() {
  const btns = $$('.filter-btn');
  const cards = $$('.product-card');
  btns.forEach(btn => {
    on(btn, 'click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !show);
        if (show) card.classList.add('reveal');
      });
    });
  });
})();

// ══════════════════════════════════════════════
// WISHLIST
// ══════════════════════════════════════════════
(function initWishlist() {
  $$('.wishlist-btn').forEach(btn => {
    on(btn, 'click', () => {
      const id = btn.dataset.id;
      if (state.wishlist.has(id)) {
        state.wishlist.delete(id);
        btn.classList.remove('active');
        showToast('❤️ Removed from wishlist');
      } else {
        state.wishlist.add(id);
        btn.classList.add('active');
        showToast('❤️ Added to wishlist!');
      }
    });
  });
})();

// ══════════════════════════════════════════════
// CART
// ══════════════════════════════════════════════
(function initCart() {
  const cartBtn = $('#cartBtn');
  const cartClose = $('#cartClose');
  const cartOverlay = $('#cartOverlay');
  const cartDrawer = $('#cartDrawer');
  const cartCount = $('#cartCount');
  const shopNowLink = $('#shopNowLink');

  function openCart() {
    cartOverlay.classList.add('open');
    cartDrawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    cartOverlay.classList.remove('open');
    cartDrawer.classList.remove('open');
    document.body.style.overflow = '';
  }
  on(cartBtn, 'click', openCart);
  on(cartClose, 'click', closeCart);
  on(cartOverlay, 'click', closeCart);
  on(shopNowLink, 'click', closeCart);

  // Add to cart buttons
  $$('.add-to-cart-btn').forEach(btn => {
    on(btn, 'click', () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = +btn.dataset.price;
      addToCart({ id, name, price, img: products[id]?.img });
    });
  });

  function addToCart(item) {
    const existing = state.cart.find(c => c.id === item.id);
    if (existing) {
      existing.qty = (existing.qty || 1) + 1;
    } else {
      state.cart.push({ ...item, qty: 1 });
    }
    updateCartUI();
    showToast(`✦ ${item.name} added to cart!`);
    // Animate cart button
    cartBtn.style.transform = 'scale(1.3)';
    setTimeout(() => cartBtn.style.transform = '', 300);
  }

  window.addToCartById = (id) => {
    const p = products[id];
    if (p) addToCart({ id, name: p.name, price: p.price, img: p.img });
  };

  function removeFromCart(id) {
    state.cart = state.cart.filter(c => c.id !== id);
    updateCartUI();
  }

  function updateCartUI() {
    const count = state.cart.reduce((s, c) => s + (c.qty || 1), 0);
    const total = state.cart.reduce((s, c) => s + c.price * (c.qty || 1), 0);
    const cartItems = $('#cartItems');
    const cartEmpty = $('#cartEmpty');
    const cartFooter = $('#cartFooter');
    const cartTotalEl = $('#cartTotal');

    // Count badge
    if (count > 0) {
      cartCount.style.display = 'flex';
      cartCount.textContent = count;
    } else {
      cartCount.style.display = 'none';
    }

    // Footer
    cartFooter.style.display = count > 0 ? 'block' : 'none';
    cartEmpty.style.display = count === 0 ? 'flex' : 'none';
    cartTotalEl.textContent = '$' + total.toLocaleString();

    // Items
    $$('.cart-item', cartItems).forEach(el => el.remove());
    state.cart.forEach(item => {
      const el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML = `
        <img src="${item.img}" alt="${item.name}" class="cart-item-img" />
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price} × ${item.qty}</div>
        </div>
        <button class="cart-item-remove" data-id="${item.id}">✕</button>
      `;
      on($('.cart-item-remove', el), 'click', () => removeFromCart(item.id));
      cartItems.appendChild(el);
    });
  }

  // Checkout
  on($('#checkoutBtn'), 'click', () => {
    if (state.cart.length === 0) return;
    showToast('🎉 Redirecting to checkout...');
    setTimeout(() => {
      state.cart = [];
      updateCartUI();
      closeCart();
    }, 1500);
  });
})();

// ══════════════════════════════════════════════
// QUICK VIEW MODAL
// ══════════════════════════════════════════════
(function initModal() {
  const overlay = $('#modalOverlay');
  const modal = $('#quickViewModal');
  const closeBtn = $('#modalClose');
  const content = $('#modalContent');

  function openModal(id) {
    const p = products[id];
    if (!p) return;
    let selectedSize = '';
    content.innerHTML = `
      <div class="modal-img-side">
        <img src="${p.img}" alt="${p.name}" />
      </div>
      <div class="modal-info-side">
        <div class="modal-tag">${p.tag}</div>
        <h2 class="modal-name">${p.name}</h2>
        <p class="modal-story">${p.story}</p>
        <div class="modal-rating">
          <span class="stars">★★★★★</span>
          <span>${p.rating} · ${p.reviews} reviews</span>
        </div>
        <div class="modal-price">$${p.price}</div>
        <p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.7;margin-bottom:28px;">${p.desc}</p>
        <div class="modal-section-title">Select Size (US)</div>
        <div class="size-grid" id="sizeGrid">
          ${p.sizes.map(s => `<button class="size-btn" data-size="${s}">${s}</button>`).join('')}
        </div>
        <button class="modal-add-btn" id="modalAddBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          Add to Cart
        </button>
      </div>
    `;
    // Size selection
    $$('.size-btn', content).forEach(btn => {
      on(btn, 'click', () => {
        $$('.size-btn', content).forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSize = btn.dataset.size;
      });
    });
    // Add to cart
    on($('#modalAddBtn'), 'click', () => {
      if (!selectedSize) { showToast('⚠️ Please select a size first!'); return; }
      window.addToCartById(id);
      closeModal();
    });
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  $$('.quick-view-btn').forEach(btn => {
    on(btn, 'click', () => openModal(btn.dataset.id));
  });
  on(closeBtn, 'click', closeModal);
  on(overlay, 'click', e => { if (e.target === overlay) closeModal(); });
})();

// ══════════════════════════════════════════════
// TESTIMONIALS SLIDER
// ══════════════════════════════════════════════
(function initSlider() {
  const track = $('#testimonialsTrack');
  const prevBtn = $('#prevBtn');
  const nextBtn = $('#nextBtn');
  const dotsContainer = $('#sliderDots');
  const cards = $$('.testimonial-card');

  function getPerPage() {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1100) return 2;
    return 3;
  }

  let perPage = getPerPage();
  let totalSlides = Math.ceil(cards.length / perPage);

  function buildDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const d = document.createElement('button');
      d.className = 'slider-dot' + (i === state.currentSlide ? ' active' : '');
      d.setAttribute('aria-label', `Slide ${i + 1}`);
      on(d, 'click', () => goTo(i));
      dotsContainer.appendChild(d);
    }
  }

  function goTo(index) {
    state.currentSlide = Math.max(0, Math.min(index, totalSlides - 1));
    const cardEl = cards[0];
    const cardW = cardEl.offsetWidth + 24; // gap
    track.style.transform = `translateX(-${state.currentSlide * perPage * cardW}px)`;
    $$('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === state.currentSlide));
  }

  on(prevBtn, 'click', () => goTo(state.currentSlide - 1));
  on(nextBtn, 'click', () => goTo(state.currentSlide + 1));

  window.addEventListener('resize', () => {
    perPage = getPerPage();
    totalSlides = Math.ceil(cards.length / perPage);
    buildDots();
    goTo(0);
  });

  buildDots();

  // Auto-play
  setInterval(() => goTo((state.currentSlide + 1) % totalSlides), 5000);
})();

// ══════════════════════════════════════════════
// NEWSLETTER
// ══════════════════════════════════════════════
(function initNewsletter() {
  const form = $('#newsletterForm');
  on(form, 'submit', (e) => {
    e.preventDefault();
    const email = $('#emailInput').value;
    if (email) {
      showToast(`🎉 Welcome! You're in the SOLE family.`);
      form.reset();
    }
  });
})();

// ══════════════════════════════════════════════
// COLOR SWATCHES
// ══════════════════════════════════════════════
(function initSwatches() {
  $$('.color-swatches').forEach(group => {
    $$('.swatch', group).forEach(swatch => {
      on(swatch, 'click', () => {
        $$('.swatch', group).forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
      });
    });
  });
})();

// ══════════════════════════════════════════════
// TOAST NOTIFICATION
// ══════════════════════════════════════════════
let toastTimer;
function showToast(msg) {
  const toast = $('#toast');
  const toastMsg = $('#toastMsg');
  toastMsg.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ══════════════════════════════════════════════
// KEYBOARD NAVIGATION
// ══════════════════════════════════════════════
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    $('#modalOverlay').classList.remove('open');
    $('#cartOverlay').classList.remove('open');
    $('#cartDrawer').classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ══════════════════════════════════════════════
// SMOOTH ANCHOR LINKS
// ══════════════════════════════════════════════
$$('a[href^="#"]').forEach(a => {
  on(a, 'click', e => {
    const target = $(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ══════════════════════════════════════════════
// INIT LOG
// ══════════════════════════════════════════════
console.log('%c SOLE ™ ', 'background:#f5a623; color:#000; font-size:24px; font-weight:bold; padding:8px 24px; border-radius:4px;');
console.log('%c Premium Shoe Storytelling Platform — v1.0', 'color:#9b99b4; font-size:12px;');
