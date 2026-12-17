// =========================================
// 1. 7 HERO SLIDES (RUNS ONLY ON index.html)
// =========================================
const heroSlides = [
  {
    tag: "EVERYDAY LUXURY • ARTIFICIAL & ANTI-TARNISH",
    title: "Shine Without Limits at Hyzon Heaven",
    desc: "Handpicked 18k gold-plated & rhodium-finish artificial jewellery crafted to give you timeless sparkle every single day."
  },
  {
    tag: "NATIONWIDE DELIVERY • PAKISTAN",
    title: "Elegance Made Effortless & Affordable",
    desc: "Experience luxury aesthetics without the heavy price tag—delivered straight to your doorstep across Pakistan in 2–3 working days."
  },
  {
    tag: "WATER-RESISTANT • LONG-LASTING SHINE",
    title: "Crafted to Glow Through Every Moment",
    desc: "Our anti-tarnish artificial pieces are designed to resist fading, keeping your favourite earrings and rings radiant."
  },
  {
    tag: "MINIMALIST TO STATEMENT PIECES",
    title: "Adorn Your Story With Subtle Grace",
    desc: "From dainty daily-wear chains to festive zircon sets, find artificial jewellery tailored for every mood and occasion."
  },
  {
    tag: "THOUGHTFUL GIFTING • VELVET CASES",
    title: "The Perfect Gift Wrapped in Sparkle",
    desc: "Pair your favourite bracelets and anklets with our plush travel jewellery cases for an unforgettable surprise."
  },
  {
    tag: "SKIN-FRIENDLY • LIGHTWEIGHT COMFORT",
    title: "Beauty You Can Wear From Dawn to Dusk",
    desc: "Feather-light, nickel-safe fashion jewellery engineered for all-day comfort at university, work, or evening events."
  },
  {
    tag: "STUDENT-FOUNDED • PASSION DRIVEN",
    title: "Curated With Heart in Pakistan",
    desc: "Explore Hyzon Heaven’s signature collection of modern artificial jewellery built for style lovers everywhere."
  }
];

let currentSlide = 0;
const heroRotator = document.getElementById("hero-rotator");
const heroTag = document.getElementById("hero-tag");
const heroTitle = document.getElementById("hero-title");
const heroDesc = document.getElementById("hero-desc");
const heroDotsContainer = document.getElementById("hero-dots");

if (heroRotator && heroDotsContainer) {
  // Create 7 progress indicator dots
  heroSlides.forEach((_, idx) => {
    const dot = document.createElement("span");
    dot.className = `hero-dot ${idx === 0 ? "active" : ""}`;
    heroDotsContainer.appendChild(dot);
  });

  function showNextHeroSlide() {
    heroRotator.classList.add("fade-out");
    setTimeout(() => {
      currentSlide = (currentSlide + 1) % heroSlides.length;
      heroTag.textContent = heroSlides[currentSlide].tag;
      heroTitle.textContent = heroSlides[currentSlide].title;
      heroDesc.textContent = heroSlides[currentSlide].desc;

      document.querySelectorAll(".hero-dot").forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentSlide);
      });
      heroRotator.classList.remove("fade-out");
    }, 300);
  }

  // Auto-change every 7 seconds (7000ms)
  let heroTimer = setInterval(showNextHeroSlide, 7000);

  // Tap/Click the text to immediately switch to the next line & reset timer
  heroRotator.addEventListener("click", () => {
    clearInterval(heroTimer);
    showNextHeroSlide();
    heroTimer = setInterval(showNextHeroSlide, 7000);
  });
}

// =========================================
// 2. PRODUCT CATALOG (Artificial Jewellery)
// =========================================
const products = [
  { id: 1, name: "Aurelia Pearl Drop Earrings", category: "earrings", price: 1450, material: "18K Gold Plated", img: "images/earring-1.jpg" },
  { id: 2, name: "Celeste Crystal Studs", category: "earrings", price: 1150, material: "Rhodium Finish", img: "images/earring-2.jpg" },
  { id: 3, name: "Solstice Layered Chain Necklace", category: "necklace", price: 2200, material: "Anti-Tarnish Brass", img: "images/necklace-1.jpg" },
  { id: 4, name: "Seraphina Zircon Pendant", category: "necklace", price: 1950, material: "18K Gold Plated", img: "images/necklace-2.jpg" },
  { id: 5, name: "Luna Clover Charm Bracelet", category: "bracelets", price: 1600, material: "Stainless Steel", img: "images/bracelet-1.jpg" },
  { id: 6, name: "Velvet Tennis Stone Bracelet", category: "bracelets", price: 1850, material: "Cubic Zirconia", img: "images/bracelet-2.jpg" },
  { id: 7, name: "Eternity Halo Adjustable Ring", category: "rings", price: 950, material: "18K Gold Plated", img: "images/ring-1.jpg" },
  { id: 8, name: "Twisted Minimalist Band", category: "rings", price: 850, material: "Anti-Tarnish Alloy", img: "images/ring-2.jpg" },
  { id: 9, name: "Dainty Starlight Anklet", category: "anklets", price: 1100, material: "18K Gold Plated", img: "images/anklet-1.jpg" },
  { id: 10, name: "Boho Pearl Beach Anklet", category: "anklets", price: 1250, material: "Faux Pearl & Alloy", img: "images/anklet-2.jpg" },
  { id: 11, name: "Blush Velvet Travel Jewellery Case", category: "jewellery-case", price: 2400, material: "Faux Leather & Velvet", img: "images/case-1.jpg" },
  { id: 12, name: "Ivory Mirror Organizer Box", category: "jewellery-case", price: 2800, material: "Suede Interior", img: "images/case-2.jpg" }
];

let cart = [];
let wishlist = [];
let activeCategory = "all";
let searchQuery = "";

// =========================================
// 3. CUTE SPARKLE CURSOR (RUNS ON ALL 4 PAGES)
// =========================================
const cursorDot = document.getElementById("cursor-dot");
const cursorRing = document.getElementById("cursor-ring");
let lastSparkleTime = 0;

if (cursorDot && cursorRing) {
  document.addEventListener("mousemove", (e) => {
    const { clientX: x, clientY: y } = e;
    cursorDot.style.left = `${x}px`;
    cursorDot.style.top = `${y}px`;
    cursorRing.style.left = `${x}px`;
    cursorRing.style.top = `${y}px`;

    const now = Date.now();
    if (now - lastSparkleTime > 45) {
      createSparkle(x, y);
      lastSparkleTime = now;
    }
  });
}

function createSparkle(x, y) {
  const sparkle = document.createElement("span");
  sparkle.className = "sparkle-particle";
  const shapes = ["✦", "✧", "•", "✨"];
  sparkle.textContent = shapes[Math.floor(Math.random() * shapes.length)];
  sparkle.style.left = `${x + (Math.random() * 14 - 7)}px`;
  sparkle.style.top = `${y + (Math.random() * 14 - 7)}px`;
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 800);
}

function attachCursorHover() {
  if (!cursorRing) return;
  const hoverables = document.querySelectorAll("a, button, input, li, .product-card, .hero-rotator, .info-card");
  hoverables.forEach((el) => {
    el.addEventListener("mouseenter", () => cursorRing.classList.add("hovered"));
    el.addEventListener("mouseleave", () => cursorRing.classList.remove("hovered"));
  });
}

// =========================================
// 4. STOREFRONT, CART & MODALS (RUNS ONLY ON index.html)
// =========================================
const productGrid = document.getElementById("product-grid");
const collectionTitle = document.getElementById("collection-title");
const productCounter = document.getElementById("product-counter");
const overlay = document.getElementById("overlay");
const categoryDrawer = document.getElementById("category-drawer");
const cartDrawer = document.getElementById("cart-drawer");
const checkoutModal = document.getElementById("checkout-modal");
const infoModal = document.getElementById("info-modal");

function renderProducts() {
  if (!productGrid) return;

  const filtered = products.filter((item) => {
    const matchesCat = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (productCounter) {
    productCounter.textContent = `Showing ${filtered.length} piece${filtered.length === 1 ? "" : "s"}`;
  }

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#777; padding:40px 0;">No jewellery matched your search.</p>`;
    return;
  }

  productGrid.innerHTML = filtered.map((product) => {
    const isLiked = wishlist.includes(product.id);
    return `
      <div class="product-card">
        <div class="product-img-box">
          <span class="material-badge">${product.material}</span>
          <button class="wish-icon ${isLiked ? "liked" : ""}" onclick="event.stopPropagation(); toggleWishlist(${product.id});" title="Save to Favourites">
            <i class="${isLiked ? "fa-solid" : "fa-regular"} fa-heart"></i>
          </button>
          <img src="${product.img}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/400x480/f7f6f4/141414?text=Hyzon+Heaven'">
          <button class="quick-add-btn" onclick="addToCart(${product.id})">+ Add to Bag</button>
        </div>
        <div class="product-info">
          <div class="product-cat">${product.category.replace("-", " ")}</div>
          <h3 class="product-title">${product.name}</h3>
          <div class="product-price">Rs. ${product.price.toLocaleString()}</div>
        </div>
      </div>
    `;
  }).join("");

  attachCursorHover();
}

function setCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll(".pill, #sidebar-categories li").forEach((el) => {
    el.classList.toggle("active", el.dataset.category === cat);
  });
  if (collectionTitle) {
    collectionTitle.textContent = cat === "all"
      ? "All Artificial Jewellery"
      : cat.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase());
  }
  renderProducts();
}

function addToCart(id) {
  const item = products.find((p) => p.id === id);
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCartUI();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const cartItemsEl = document.getElementById("cart-items");
  const cartCountEl = document.getElementById("cart-count");
  const cartSubtotalEl = document.getElementById("cart-subtotal");
  if (!cartItemsEl || !cartCountEl || !cartSubtotalEl) return;

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalQty;
  cartSubtotalEl.textContent = `Rs. ${subtotal.toLocaleString()}`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-msg">Your bag is currently empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}">
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <span>Rs. ${item.price.toLocaleString()} × ${item.qty}</span>
      </div>
      <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
    </div>
  `).join("");

  attachCursorHover();
}

function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((w) => w !== id);
  } else {
    wishlist.push(id);
  }
  const wishCount = document.getElementById("wishlist-count");
  if (wishCount) wishCount.textContent = wishlist.length;
  renderProducts();
}

function openInfoModal(key) {
  if (!infoModal || !overlay) return;
  const titleEl = document.getElementById("info-modal-title");
  const bodyEl = document.getElementById("info-modal-body");

  if (key === "wishlist") {
    titleEl.textContent = "Your Saved Favourites";
    if (wishlist.length === 0) {
      bodyEl.innerHTML = `<p>You haven't added any items to your favourites yet. Tap the heart icon on any jewellery piece to save it here!</p>`;
    } else {
      const savedItems = products.filter((p) => wishlist.includes(p.id));
      bodyEl.innerHTML = savedItems.map((item) => `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}">
          <div class="cart-item-details">
            <h4>${item.name}</h4>
            <span>Rs. ${item.price.toLocaleString()}</span>
          </div>
          <button class="btn-primary" style="padding:8px 14px; font-size:11px;" onclick="closeDrawers(); addToCart(${item.id});">Add to Bag</button>
        </div>
      `).join("");
    }
  }

  infoModal.classList.add("open");
  overlay.classList.add("active");
  attachCursorHover();
}

function openCart() {
  if (cartDrawer && overlay) {
    cartDrawer.classList.add("open");
    overlay.classList.add("active");
  }
}

function closeDrawers() {
  if (categoryDrawer) categoryDrawer.classList.remove("open");
  if (cartDrawer) cartDrawer.classList.remove("open");
  if (checkoutModal) checkoutModal.classList.remove("open");
  if (infoModal) infoModal.classList.remove("open");
  if (overlay) overlay.classList.remove("active");
}

if (productGrid) {
  document.querySelectorAll(".pill").forEach((pill) => {
    pill.addEventListener("click", () => setCategory(pill.dataset.category));
  });

  document.querySelectorAll("#sidebar-categories li").forEach((li) => {
    li.addEventListener("click", () => {
      setCategory(li.dataset.category);
      closeDrawers();
      document.getElementById("collection").scrollIntoView({ behavior: "smooth" });
    });
  });

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  document.getElementById("menu-toggle").addEventListener("click", () => {
    categoryDrawer.classList.add("open");
    overlay.classList.add("active");
  });

  document.getElementById("cart-btn").addEventListener("click", openCart);
  document.getElementById("wishlist-btn").addEventListener("click", () => openInfoModal("wishlist"));
  document.getElementById("close-menu").addEventListener("click", closeDrawers);
  document.getElementById("close-cart").addEventListener("click", closeDrawers);
  overlay.addEventListener("click", closeDrawers);

  document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) return alert("Please add some jewellery to your bag first!");
    cartDrawer.classList.remove("open");
    checkoutModal.classList.add("open");
  });

  document.getElementById("checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for shopping at Hyzon Heaven Pakistan! Your order will be delivered in 2–3 working days.");
    cart = [];
    updateCartUI();
    closeDrawers();
  });

  renderProducts();
}

// =========================================
// 5. SCROLL REVEAL (RUNS ON ALL 4 PAGES)
// =========================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
attachCursorHover();