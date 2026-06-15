/* ==========================================================================
   Premium Bakers - Core JavaScript Logic & Interactions
   ========================================================================== */

// --- PRODUCT CATALOG DATABASE ---
const PRODUCTS = [
  // 🎂 Birthday Cakes
  {
    id: "cake-birthday",
    name: "Celebration Birthday Cake",
    category: "birthday-cakes",
    price: 45.00,
    rating: 4.9,
    description: "Funfetti-stuffed layers of yellow cake with smooth vanilla buttercream frosting and colorful festive sprinkles.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=60",
    featured: true,
    ingredients: "Organic wheat flour, cane sugar, unsalted butter, farm-fresh eggs, pure vanilla extract, rainbow funfetti sprinkles.",
    allergens: "Gluten, Dairy, Eggs",
    reviews: [
      { name: "Emily T.", stars: 5, text: "My daughter loved this cake for her 8th birthday! Super moist and beautifully decorated." },
      { name: "Michael K.", stars: 4, text: "Classic funfetti flavor. Buttercream was a bit sweet but overall excellent." }
    ]
  },
  {
    id: "cake-forest",
    name: "Classic Black Forest Cake",
    category: "birthday-cakes",
    price: 36.99,
    rating: 4.8,
    description: "Traditional German chocolate sponge soaked in cherry liqueur, filled with whipped cream and sweet dark cherries.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60",
    featured: false,
    ingredients: "Dark chocolate, Belgian cocoa, sour cherries, cherry liqueur, heavy whipping cream, organic sugar.",
    allergens: "Gluten, Dairy, Eggs, Alcohol",
    reviews: [
      { name: "Hans G.", stars: 5, text: "Authentic German taste. The cherry liqueur was perfectly balanced." }
    ]
  },
  {
    id: "cake-fruit",
    name: "Fresh Seasonal Fruit Cake",
    category: "birthday-cakes",
    price: 39.50,
    rating: 4.7,
    description: "Light vanilla sponge layered with custard and loaded with fresh local strawberries, kiwi, blueberries, and peaches.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=60",
    featured: false,
    ingredients: "Vanilla sponge, fresh strawberries, kiwi, blueberries, custard cream, apricot glaze.",
    allergens: "Gluten, Dairy, Eggs",
    reviews: []
  },

  // 👰 Wedding Cakes
  {
    id: "cake-wedding",
    name: "Majestic Rose Wedding Cake",
    category: "wedding-cakes",
    price: 180.00,
    rating: 5.0,
    description: "Elegant 3-tier cake, flavored with vanilla almond, filled with raspberry compote, and decorated with white chocolate roses.",
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=500&auto=format&fit=crop&q=60",
    featured: true,
    ingredients: "Vanilla almond sponge, raspberry compote, white chocolate fondant, edible gold leaf and sprinkles.",
    allergens: "Gluten, Dairy, Eggs, Nuts",
    reviews: [
      { name: "Sophia M.", stars: 5, text: "This was the centerpiece of our wedding reception. Truly breathtaking and delicious!" }
    ]
  },
  {
    id: "cake-wedding-gold",
    name: "Elegant Gold Leaf Cascade Cake",
    category: "wedding-cakes",
    price: 210.00,
    rating: 4.9,
    description: "A breathtaking 3-tier white velvet cake adorned with 24k edible gold leaf flakes cascading down vanilla bean buttercream.",
    image: "hero_bakery_bg.png",
    featured: false,
    ingredients: "White velvet sponge, vanilla bean buttercream, 24k edible gold leaf sheets, organic sugar glaze.",
    allergens: "Gluten, Dairy, Eggs",
    reviews: [
      { name: "Arthur D.", stars: 5, text: "An absolute showstopper! Tasted as luxurious as it looked." }
    ]
  },

  // 💑 Anniversary Cakes
  {
    id: "cake-choc",
    name: "Belgian Chocolate Truffle Cake",
    category: "anniversary-cakes",
    price: 38.99,
    rating: 4.9,
    description: "Layers of moist chocolate sponge filled with rich Belgian dark chocolate ganache and decorated with chocolate curls.",
    image: "chocolate_cake.png",
    featured: true,
    ingredients: "Belgian dark chocolate, heavy whipping cream, Dutch cocoa powder, brown sugar, butter, flour.",
    allergens: "Gluten, Dairy, Eggs",
    reviews: [
      { name: "David V.", stars: 5, text: "The richest chocolate cake in town. Perfect for celebrating our anniversary." }
    ]
  },
  {
    id: "cake-velvet",
    name: "Signature Red Velvet Cake",
    category: "anniversary-cakes",
    price: 42.50,
    rating: 5.0,
    description: "Decadent deep red cocoa sponge layered with sweet cream cheese frosting and sprinkled with velvet cake crumbs.",
    image: "red_velvet_cake.png",
    featured: true,
    ingredients: "Buttermilk, cocoa powder, cream cheese, organic butter, natural red food coloring, vanilla extract.",
    allergens: "Gluten, Dairy, Eggs",
    reviews: [
      { name: "Clara J.", stars: 5, text: "The cream cheese frosting is heavenly. Highly recommended for couples!" }
    ]
  },

  // 🎨 Customized Cakes
  {
    id: "cake-custom-minimalist",
    name: "Korean Minimalist Lettering Cake",
    category: "customized-cakes",
    price: 35.00,
    rating: 4.8,
    description: "Chic and modern pastel-toned cake with custom handwriting lettering. Perfect for customized messages.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=60",
    featured: false,
    ingredients: "Vanilla sponge, whipped cream, custom gel food color, sugar syrup, handwriting piping frosting.",
    allergens: "Gluten, Dairy, Eggs",
    reviews: [
      { name: "Jessie P.", stars: 5, text: "Perfect size and the lettering was exactly what I requested!" }
    ]
  },
  {
    id: "cake-custom-floral",
    name: "Garden Floral Customized Cake",
    category: "customized-cakes",
    price: 55.00,
    rating: 4.9,
    description: "Featuring piped buttercream flowers, delicate pastel swirls, and gold-dusted chocolate macarons on top.",
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=500&auto=format&fit=crop&q=60",
    featured: false,
    ingredients: "Buttercream frosting, organic honey, almond macarons, lavender-infused vanilla sponge.",
    allergens: "Gluten, Dairy, Eggs, Nuts",
    reviews: []
  },

  // 🧁 Cupcakes
  {
    id: "cupcake-gold-sparkle",
    name: "Premium Gold Cupcake",
    category: "cupcakes",
    price: 4.00,
    rating: 4.9,
    description: "Moist vanilla bean cupcake topped with pink rose-infused buttercream icing and an edible sugar rose bud.",
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=500&auto=format&fit=crop&q=60",
    featured: false,
    ingredients: "Vanilla bean, rose water extract, unsalted butter, organic flour, farm eggs, powdered sugar.",
    allergens: "Gluten, Dairy, Eggs",
    reviews: [
      { name: "Lily H.", stars: 5, text: "Almost too beautiful to eat, but it tasted delicious!" }
    ]
  },
  {
    id: "cupcake-choc-ganache",
    name: "Double Chocolate Fudge Cupcake",
    category: "cupcakes",
    price: 4.25,
    rating: 4.8,
    description: "Rich dark chocolate cupcake filled with liquid fudge and topped with a glossy chocolate ganache star.",
    image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=500&auto=format&fit=crop&q=60",
    featured: false,
    ingredients: "Cocoa, dark chocolate chunks, chocolate fudge center, cream, wheat flour, organic cane sugar.",
    allergens: "Gluten, Dairy, Eggs",
    reviews: []
  },
  {
    id: "cupcake-salted-caramel",
    name: "Salted Caramel Pecan Cupcake",
    category: "cupcakes",
    price: 4.50,
    rating: 4.7,
    description: "Caramel sponge topped with salted caramel buttercream, pecan crumble, and a sweet caramel drizzle.",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&auto=format&fit=crop&q=60",
    featured: false,
    ingredients: "Caramel syrup, pecan pieces, brown sugar, butter, flour, heavy cream, sea salt.",
    allergens: "Gluten, Dairy, Eggs, Nuts",
    reviews: []
  },

  // 🧁 Pastries
  {
    id: "pastry-straw",
    name: "Gourmet Strawberry Pastry",
    category: "pastries",
    price: 5.99,
    rating: 4.9,
    description: "Crispy puff pastry layers sandwiched with fresh strawberries and light vanilla bean pastry cream.",
    image: "strawberry_pastry.png",
    featured: true,
    ingredients: "Puff pastry flour, fresh local strawberries, vanilla bean pod, organic milk, eggs, powdered sugar.",
    allergens: "Gluten, Dairy, Eggs",
    reviews: [
      { name: "Grace L.", stars: 5, text: "Incredibly flaky pastry. The vanilla cream is light and not too sweet." }
    ]
  },
  {
    id: "pastry-choc-fudge",
    name: "Decadent Chocolate Fudge Pastry",
    category: "pastries",
    price: 5.50,
    rating: 4.8,
    description: "A single-serving slice of rich chocolate fudge cake topped with a glossy chocolate drip.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60",
    featured: false,
    ingredients: "Chocolate sponge, fudge syrup, dark cocoa glaze, fresh cream frosting.",
    allergens: "Gluten, Dairy, Eggs",
    reviews: []
  },
  {
    id: "pastry-caramel-scotch",
    name: "Butterscotch Caramel Pastry",
    category: "pastries",
    price: 5.75,
    rating: 4.6,
    description: "Sponge pastry infused with butterscotch syrup, topped with crunchy praline and butterscotch drizzle.",
    image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=500&auto=format&fit=crop&q=60",
    featured: false,
    ingredients: "Butterscotch chips, caramel glaze, sponge cake flour, praline crunch, butter.",
    allergens: "Gluten, Dairy, Eggs",
    reviews: []
  },

  // 🍫 Desserts
  {
    id: "dessert-brownie",
    name: "Fudge Chocolate Walnut Brownie",
    category: "desserts",
    price: 4.50,
    rating: 4.9,
    description: "Ultra-chewy brownie slice baked with premium cocoa, folded chocolate chips, and chopped raw walnuts.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60",
    featured: false,
    ingredients: "Belgian cocoa powder, chocolate chips, walnuts, eggs, brown butter, organic wheat flour.",
    allergens: "Gluten, Dairy, Eggs, Nuts",
    reviews: [
      { name: "Robert H.", stars: 5, text: "Fudgy and chewy! The walnuts add the perfect texture." }
    ]
  },
  {
    id: "dessert-cheesecake",
    name: "New York Creamy Cheesecake",
    category: "desserts",
    price: 6.99,
    rating: 4.8,
    description: "Rich, velvety cream cheese cake on a graham cracker crust, topped with fresh blueberry glaze.",
    image: "https://images.unsplash.com/photo-1524351199679-46cddf530c04?w=500&auto=format&fit=crop&q=60",
    featured: false,
    ingredients: "Philadelphia cream cheese, sour cream, graham cracker crumbs, organic butter, fresh blueberries.",
    allergens: "Gluten, Dairy, Eggs",
    reviews: []
  },
  {
    id: "dessert-donut-custard",
    name: "Chocolate Custard Filled Donut",
    category: "desserts",
    price: 3.99,
    rating: 4.8,
    description: "Yeast-raised brioche donut, filled with fresh vanilla custard, and glazed with dark chocolate ganache.",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&auto=format&fit=crop&q=60",
    featured: false,
    ingredients: "Brioche dough, vanilla custard pudding, Belgian chocolate ganache glaze.",
    allergens: "Gluten, Dairy, Eggs",
    reviews: []
  }
];

// --- REVIEWS DATABASE ---
const REVIEWS = [
  {
    name: "Sophia Martinez",
    role: "Bride",
    stars: 5,
    quote: "Premium Bakers designed our wedding cake and it was absolutely magnificent! Isabella listened to all our custom ideas, and the Belgian chocolate layers were delicious. Our guests are still talking about it!",
    avatar: "👰"
  },
  {
    name: "James Henderson",
    role: "Local Food Critic",
    stars: 5,
    quote: "The sourdough garlic bread here is a triumph. Crispy crust, perfect chewy crumb structure, and that rich roasted garlic flavor. An absolute masterpiece of baking craft.",
    avatar: "👨"
  },
  {
    name: "Emily Thompson",
    role: "Mother of Two",
    stars: 5,
    quote: "We order custom birthday cakes for our kids every year. Not only are Clara's design decorations beautiful and clean, but the cakes are always incredibly moist and fresh.",
    avatar: "👩"
  },
  {
    name: "David Vance",
    role: "Gourmet Enthusiast",
    stars: 4,
    quote: "The Red Velvet cake slice with fresh cream cheese is heavenly. The dual theme vibe of the bakery makes picking up treats on Saturday mornings an absolute ritual.",
    avatar: "🤵"
  }
];

// --- GALLERY DATABASE ---
const GALLERY = [
  { category: "cakes", url: "red_velvet_cake.png", caption: "Freshly Cut Red Velvet Cake" },
  { category: "cakes", url: "chocolate_cake.png", caption: "Gourmet Belgian Chocolate Fudge" },
  { category: "pastries", url: "strawberry_pastry.png", caption: "Crispy Strawberry Puff Pastry" },
  { category: "interior", url: "hero_bakery_bg.png", caption: "Our Cozy Bakery Counter Display" },
  { category: "process", url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=60", caption: "Kneading Sourdough Wild Yeast Bread" },
  { category: "pastries", url: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600&auto=format&fit=crop&q=60", caption: "Caramel Praline Custard Pastry Cup" },
  { category: "cakes", url: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600&auto=format&fit=crop&q=60", caption: "Handcrafted 3-Tier Cream Wedding Cake" },
  { category: "process", url: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&auto=format&fit=crop&q=60", caption: "Glazing Hot Yeast-Raised Donuts" },
  { category: "interior", url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=60", caption: "Morning Prep - Ready for Sweet Lovers" }
];


// --- STATE MANAGEMENT ---
let cart = [];
let promoDiscount = 0; // percentage, e.g. 15 for 15%
let activePromoCode = "";
let currentCheckoutStep = 1;
let currentTrackingInterval = null;
let currentGalleryIndex = 0;
let filteredGallery = [...GALLERY];
// --- ON DOM CONTENT LOADED ---
document.addEventListener("DOMContentLoaded", () => {
  // Clear localStorage once if switching currency to INR
  if (localStorage.getItem("premiumbakers_currency") !== "INR") {
    localStorage.removeItem("premiumbakers_orders");
    localStorage.removeItem("premiumbakers_custom_requests");
    localStorage.removeItem("premiumbakers_customers");
    localStorage.removeItem("premiumbakers_products");
    localStorage.setItem("premiumbakers_currency", "INR");
  }

  // Convert all initial base product prices to INR (80x scaling)
  if (!window.productsPriceScaled) {
    PRODUCTS.forEach(p => {
      p.price = Math.round(p.price * 80);
    });
    window.productsPriceScaled = true;
  }

  // Initialize Loader Simulation
  initLoader();

  // Initialize Custom Cursor
  initCustomCursor();

  // Initialize Theme (Light/Dark)
  initTheme();

  // Load persistent database elements from localStorage
  loadProductsFromLocalStorage();
  seedMockDatabase();

  // Populate UI Components
  renderBestSellers();
  renderSignatureCarousel();
  renderMenuGrid("all");
  renderGalleryGrid("all");
  renderReviewsSlider();

  // Initialize Canvas Gold Sparkles Rain
  initGoldSparklesCanvas();

  // Set Up DOM Event Listeners
  setupEventListeners();
  initAdminPortalListeners();

  // Set minimum date for Custom Cake orders to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateInput = document.getElementById("cakeDeliveryDate");
  if (dateInput) {
    dateInput.min = tomorrow.toISOString().split("T")[0];
  }
});

// --- LOADER SYSTEM ---
function initLoader() {
  const loader = document.getElementById("loadingScreen");
  const progress = document.getElementById("loaderProgress");
  let width = 0;

  // Animate parts of loader cake SVG
  const layer3 = document.querySelector(".cake-layer-3");
  const layer2 = document.querySelector(".cake-layer-2");
  const layer1 = document.querySelector(".cake-layer-1");
  const piping = document.querySelector(".piping-bag");
  const drip = document.querySelector(".frosting-drip");
  const candle = document.querySelector(".candle");
  const flame = document.querySelector(".flame");

  setTimeout(() => { if (layer3) layer3.style.opacity = "1"; }, 100);
  setTimeout(() => { if (layer2) layer2.style.opacity = "1"; }, 400);
  setTimeout(() => { if (layer1) layer1.style.opacity = "1"; }, 700);
  setTimeout(() => { if (piping) piping.style.opacity = "1"; }, 1000);
  setTimeout(() => { if (drip) drip.style.opacity = "1"; }, 1200);
  setTimeout(() => { 
    if (candle) candle.style.opacity = "1";
    if (flame) flame.style.opacity = "1";
  }, 1500);

  const interval = setInterval(() => {
    width += 5;
    if (progress) progress.style.width = width + "%";

    if (width >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add("fade-out");
        // Trigger Stats Counter check and Animation Trigger check
        initScrollAnimations();
      }, 500);
    }
  }, 90);
}

// --- CUSTOM CURSOR ---
function initCustomCursor() {
  const cursor = document.getElementById("customCursor");
  const cursorDot = document.getElementById("customCursorDot");
  
  // Read preference from localStorage
  const savedCursor = localStorage.getItem("customCursorPref");
  if (savedCursor === "active") {
    document.body.classList.add("custom-cursor-active");
  }

  let posX = 0, posY = 0;
  let mouseX = 0, mouseY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Dot instantly follows mouse
    if (cursorDot) {
      cursorDot.style.left = mouseX + "px";
      cursorDot.style.top = mouseY + "px";
    }
  });

  // Circle follows mouse with a slight lag
  function updateCursorPhysics() {
    posX += (mouseX - posX) * 0.15;
    posY += (mouseY - posY) * 0.15;

    if (cursor) {
      cursor.style.left = posX + "px";
      cursor.style.top = posY + "px";
    }
    requestAnimationFrame(updateCursorPhysics);
  }
  updateCursorPhysics();

  // Add hover effect states
  const addHoverListeners = (selector) => {
    document.querySelectorAll(selector).forEach(item => {
      item.addEventListener("mouseenter", () => cursor.classList.add("hover"));
      item.addEventListener("mouseleave", () => cursor.classList.remove("hover"));
    });
  };

  // Run hover binds
  setTimeout(() => {
    addHoverListeners("a, button, .category-tab, select, input, textarea, .gallery-item, .cart-qty-ctrl button");
  }, 2000); // Wait for dynamic items to load
}

// --- DUAL THEME ---
function initTheme() {
  const themeToggle = document.getElementById("themeToggle");
  const sunIcon = document.querySelector(".sun-icon");
  const moonIcon = document.querySelector(".moon-icon");

  const savedTheme = localStorage.getItem("theme") || "light";
  
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    document.body.classList.remove("light-mode");
    if (sunIcon) sunIcon.classList.add("hidden");
    if (moonIcon) moonIcon.classList.remove("hidden");
  } else {
    document.body.classList.add("light-mode");
    document.body.classList.remove("dark-mode");
    if (sunIcon) sunIcon.classList.remove("hidden");
    if (moonIcon) moonIcon.classList.add("hidden");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      if (document.body.classList.contains("light-mode")) {
        document.body.classList.replace("light-mode", "dark-mode");
        localStorage.setItem("theme", "dark");
        if (sunIcon) sunIcon.classList.add("hidden");
        if (moonIcon) moonIcon.classList.remove("hidden");
      } else {
        document.body.classList.replace("dark-mode", "light-mode");
        localStorage.setItem("theme", "light");
        if (sunIcon) sunIcon.classList.remove("hidden");
        if (moonIcon) moonIcon.classList.add("hidden");
      }
    });
  }
}

// --- POPULATE DATA COMPONENTS ---

// 1. Best Sellers Grid
function renderBestSellers() {
  const container = document.getElementById("bestSellersContainer");
  if (!container) return;

  const bestSellers = PRODUCTS.slice(0, 4); // Take first 4 items as best sellers
  container.innerHTML = bestSellers.map(product => `
    <div class="best-seller-card glass animate-on-scroll">
      <div class="card-img-wrapper" onclick="openProductDetails('${product.id}')" style="cursor: pointer;">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <h3 onclick="openProductDetails('${product.id}')" style="cursor: pointer;">${product.name}</h3>
      <p>${product.description}</p>
      <div class="card-meta">
        <span class="price">₹${product.price.toFixed(2)}</span>
        <span class="rating">★ ${product.rating.toFixed(1)}</span>
      </div>
      <button class="btn btn-primary btn-sm btn-block btn-add-cart" onclick="triggerAddToCart('${product.id}', this)">
        Add to Cart
      </button>
    </div>
  `).join("");
}

// 2. Featured Signature Carousel
let signatureIndex = 0;
let carouselInterval = null;

function renderSignatureCarousel() {
  const carousel = document.getElementById("featuredCarousel");
  const indicators = document.getElementById("carouselIndicators");
  if (!carousel) return;

  const featured = PRODUCTS.filter(p => p.featured);

  // Render slides
  carousel.innerHTML = featured.map((product, idx) => `
    <div class="featured-slide ${idx === 0 ? 'active' : ''}" data-index="${idx}">
      <div class="featured-slide-img" onclick="openProductDetails('${product.id}')" style="cursor: pointer;">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="featured-slide-content">
        <span class="sub-title">Flagship Recipe</span>
        <h3 onclick="openProductDetails('${product.id}')" style="cursor: pointer;">${product.name}</h3>
        <p>${product.description}</p>
        <div class="price-row">
          <span class="price-val">₹${product.price.toFixed(2)}</span>
          <span class="rating">★ ${product.rating.toFixed(1)}</span>
        </div>
        <button class="btn btn-primary" onclick="triggerAddToCart('${product.id}', this)">Order Signature Item</button>
      </div>
    </div>
  `).join("");

  // Render dots
  if (indicators) {
    indicators.innerHTML = featured.map((_, idx) => `
      <button class="indicator-dot ${idx === 0 ? 'active' : ''}" onclick="setSignatureSlide(${idx})" aria-label="Go to slide ${idx+1}"></button>
    `).join("");
  }

  startSignatureAutoPlay();
}

function showSignatureSlide(idx) {
  const slides = document.querySelectorAll(".featured-slide");
  const dots = document.querySelectorAll(".indicator-dot");
  if (!slides.length) return;

  const featuredCount = slides.length;
  
  // Wrap bounds
  if (idx >= featuredCount) signatureIndex = 0;
  else if (idx < 0) signatureIndex = featuredCount - 1;
  else signatureIndex = idx;

  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  const targetSlide = document.querySelector(`.featured-slide[data-index="${signatureIndex}"]`);
  if (targetSlide) targetSlide.classList.add("active");
  
  if (dots[signatureIndex]) dots[signatureIndex].classList.add("active");
}

function setSignatureSlide(idx) {
  stopSignatureAutoPlay();
  showSignatureSlide(idx);
  startSignatureAutoPlay();
}

function startSignatureAutoPlay() {
  if (carouselInterval) clearInterval(carouselInterval);
  carouselInterval = setInterval(() => {
    showSignatureSlide(signatureIndex + 1);
  }, 6000);
}

function stopSignatureAutoPlay() {
  if (carouselInterval) clearInterval(carouselInterval);
}

// 3. E-commerce Menu Grid (Filterable)
function renderMenuGrid(category = "all", filterText = "", sortBy = "default") {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;

  // Filter items
  let items = PRODUCTS.filter(product => {
    const matchesCategory = category === "all" || product.category === category;
    const matchesSearch = product.name.toLowerCase().includes(filterText.toLowerCase()) || 
                          product.description.toLowerCase().includes(filterText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort items
  if (sortBy === "low-high") {
    items.sort((a, b) => a.price - b.price);
  } else if (sortBy === "high-low") {
    items.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    items.sort((a, b) => b.rating - a.rating);
  }

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-results-message" style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem;">
        <span style="font-size: 3rem;">🥨</span>
        <h3 style="margin-top: 1rem; font-family: var(--font-display);">No Bakery Delights Found</h3>
        <p>Try searching for another keyword or check a different category.</p>
      </div>
    `;
    return;
  }

  // Render cards with delayed staggered entry animations
  grid.innerHTML = items.map((product, index) => {
    // Add staggered delay inline style
    const delay = (index % 4) * 0.1;
    return `
      <div class="product-card glass stagger-menu-item" style="animation-delay: ${delay}s">
        <div class="product-card-img-box" onclick="openProductDetails('${product.id}')" style="cursor: pointer;">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <h3 onclick="openProductDetails('${product.id}')" style="cursor: pointer;">${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-card-footer">
          <div class="product-card-price-rating">
            <span class="price">₹${product.price.toFixed(2)}</span>
            <div class="rating" style="margin-top: 0.2rem;">★ ${product.rating.toFixed(1)}</div>
          </div>
          <button class="add-cart-slide-btn" onclick="triggerAddToCart('${product.id}', this)">
            <span>Add to Cart 🛒</span>
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// 4. Customer Reviews Carousel
let reviewIndex = 0;
let reviewInterval = null;

function renderReviewsSlider() {
  const slider = document.getElementById("reviewsSlider");
  const dotsContainer = document.getElementById("reviewsSliderDots");
  if (!slider) return;

  // Render slides
  slider.innerHTML = REVIEWS.map((review, idx) => `
    <div class="review-slide ${idx === 0 ? 'active' : ''}" data-index="${idx}">
      <div class="review-stars">${"★".repeat(review.stars)}${"☆".repeat(5-review.stars)}</div>
      <blockquote class="review-quote">"${review.quote}"</blockquote>
      <div class="review-author">
        <div class="author-img">${review.avatar}</div>
        <div class="author-info">
          <h4>${review.name}</h4>
          <span>${review.role}</span>
        </div>
      </div>
    </div>
  `).join("");

  // Render dots
  if (dotsContainer) {
    dotsContainer.innerHTML = REVIEWS.map((_, idx) => `
      <button class="slider-dot ${idx === 0 ? 'active' : ''}" onclick="setReviewSlide(${idx})" aria-label="Go to testimonial ${idx+1}"></button>
    `).join("");
  }

  startReviewAutoPlay();
}

function showReviewSlide(idx) {
  const slides = document.querySelectorAll(".review-slide");
  const dots = document.querySelectorAll(".slider-dot");
  if (!slides.length) return;

  if (idx >= slides.length) reviewIndex = 0;
  else if (idx < 0) reviewIndex = slides.length - 1;
  else reviewIndex = idx;

  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  // Slide translation using flex-basis offset
  const slider = document.getElementById("reviewsSlider");
  if (slider) {
    slider.style.transform = `translateX(-${reviewIndex * 100}%)`;
  }

  if (slides[reviewIndex]) slides[reviewIndex].classList.add("active");
  if (dots[reviewIndex]) dots[reviewIndex].classList.add("active");
}

function setReviewSlide(idx) {
  stopReviewAutoPlay();
  showReviewSlide(idx);
  startReviewAutoPlay();
}

function startReviewAutoPlay() {
  if (reviewInterval) clearInterval(reviewInterval);
  reviewInterval = setInterval(() => {
    showReviewSlide(reviewIndex + 1);
  }, 7000);
}

function stopReviewAutoPlay() {
  if (reviewInterval) clearInterval(reviewInterval);
}

// 5. Gallery Grid
function renderGalleryGrid(filter = "all") {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;

  filteredGallery = GALLERY.filter(item => filter === "all" || item.category === filter);

  grid.innerHTML = filteredGallery.map((item, idx) => `
    <div class="gallery-item animate-on-scroll" onclick="openLightbox(${idx})">
      <img src="${item.url}" alt="${item.caption}">
      <div class="gallery-item-overlay">
        <h4>${item.caption}</h4>
        <p>${item.category.toUpperCase()}</p>
      </div>
    </div>
  `).join("");
  
  // Re-observe gallery photos for scroll-triggered fades
  observeScrollElements();
}

// --- LIGHTBOX SYSTEM ---
function openLightbox(index) {
  currentGalleryIndex = index;
  const modal = document.getElementById("lightboxModal");
  const img = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");

  if (!modal || !img || !caption) return;

  const item = filteredGallery[currentGalleryIndex];
  img.src = item.url;
  caption.textContent = item.caption;

  modal.classList.remove("hidden");
  modal.style.opacity = "0";
  setTimeout(() => modal.style.opacity = "1", 10);
  
  // Disable body scroll
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const modal = document.getElementById("lightboxModal");
  if (!modal) return;

  modal.style.opacity = "0";
  setTimeout(() => {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }, 400);
}

function navigateLightbox(dir) {
  currentGalleryIndex += dir;
  
  if (currentGalleryIndex >= filteredGallery.length) currentGalleryIndex = 0;
  else if (currentGalleryIndex < 0) currentGalleryIndex = filteredGallery.length - 1;

  const img = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");
  
  if (!img || !caption) return;

  // Quick cross-fade effect
  img.style.opacity = "0";
  setTimeout(() => {
    const item = filteredGallery[currentGalleryIndex];
    img.src = item.url;
    caption.textContent = item.caption;
    img.style.opacity = "1";
  }, 200);
}


// --- GOLD SPARKLES CANVAS ANIMATION ---
function initGoldSparklesCanvas() {
  const canvas = document.getElementById("heroAnimationCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Load custom gold sparkle SVG image
  const sparkleImg = new Image();
  sparkleImg.src = "sparkle.svg";

  const sparkles = [];
  const maxSparkles = 45;

  class Sparkle {
    constructor() {
      this.reset();
      this.y = Math.random() * height; // Distribute vertically on init
    }

    reset() {
      this.x = Math.random() * width;
      this.y = -20;
      this.size = Math.random() * 12 + 8;
      this.speedX = Math.random() * 1.5 - 0.75;
      this.speedY = Math.random() * 1.0 + 0.8;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 1.5 - 0.75;
      this.opacity = Math.random() * 0.4 + 0.6;
    }

    update() {
      this.x += this.speedX + Math.sin(this.y / 40) * 0.3; // Gentle drift
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;

      // Reset when falling off canvas bounds
      if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = this.opacity;
      
      // If SVG image loaded successfully, draw it; else, draw a vector curve path fallback
      if (sparkleImg.complete && sparkleImg.naturalWidth !== 0) {
        ctx.drawImage(sparkleImg, -this.size / 2, -this.size / 2, this.size, this.size);
      } else {
        // Fallback drawing a simple golden sparkle/star
        ctx.fillStyle = "#D4AF37"; // Metallic Gold
        ctx.beginPath();
        ctx.moveTo(0, -this.size / 2);
        ctx.quadraticCurveTo(0, 0, this.size / 2, 0);
        ctx.quadraticCurveTo(0, 0, 0, this.size / 2);
        ctx.quadraticCurveTo(0, 0, -this.size / 2, 0);
        ctx.quadraticCurveTo(0, 0, 0, -this.size / 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // Populate sparkles pool
  for (let i = 0; i < maxSparkles; i++) {
    sparkles.push(new Sparkle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Only draw steam and sparkles when on screen / hero active
    if (window.scrollY < height) {
      sparkles.forEach(sparkle => {
        sparkle.update();
        sparkle.draw();
      });
    }

    requestAnimationFrame(animate);
  }
  
  // Wait for page transition to start loop
  setTimeout(animate, 1000);
}


// --- STEAM PARTICLES EMITTER ---
// Generates steam rising from cake/bread items on hover
function triggerSteamEffect(element) {
  let activeSteam = true;
  
  element.addEventListener("mouseleave", () => { activeSteam = false; });
  
  const emitSteam = () => {
    if (!activeSteam) return;

    const steam = document.createElement("div");
    steam.className = "steam-particle";
    
    // Position puff near the center of the hovered element
    const rect = element.getBoundingClientRect();
    steam.style.left = (rect.left + rect.width / 2 + (Math.random() * 40 - 20) + window.scrollX) + "px";
    steam.style.top = (rect.top + 30 + window.scrollY) + "px";

    // Set custom size and speed variables for inline CSS keyframes
    const size = Math.random() * 15 + 10;
    steam.style.width = size + "px";
    steam.style.height = size + "px";
    steam.style.setProperty("--drift-x", (Math.random() * 40 - 20) + "px");

    document.body.appendChild(steam);

    // Auto cleanup after anim finishes (2 seconds)
    setTimeout(() => {
      steam.remove();
    }, 2000);

    // Repeat emitter
    setTimeout(emitSteam, 250);
  };

  emitSteam();
}


// --- SCROLL ANIMATIONS SYSTEM ---
function initScrollAnimations() {
  const header = document.getElementById("mainHeader");
  
  // Header scrolled sticky transition
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    
    // Parallax hero bg effect
    const heroBg = document.getElementById("heroBg");
    if (heroBg && window.scrollY < window.innerHeight) {
      heroBg.style.transform = `translateY(${window.scrollY * 0.4}px) scale(1.05)`;
    }
  });

  observeScrollElements();
  initCountersObserver();
}

function observeScrollElements() {
  const scrollElements = document.querySelectorAll(".animate-on-scroll");

  const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("appear");
        elementObserver.unobserve(entry.target); // Trigger once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
  });

  scrollElements.forEach(el => elementObserver.observe(el));
}

// Counters trigger when section enters viewport
function initCountersObserver() {
  const countersSection = document.getElementById("statsCounters");
  if (!countersSection) return;

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  countObserver.observe(countersSection);
}

function animateCounters() {
  const counters = document.querySelectorAll(".stat-number");
  
  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    const duration = 2000; // 2 seconds
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = Math.ceil(target / steps);
    
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target.toLocaleString() + (target === 14 ? "" : "+");
        clearInterval(timer);
      } else {
        counter.textContent = current.toLocaleString() + "+";
      }
    }, stepTime);
  });
}


// --- E-COMMERCE CORE LOGIC ---

// Add item to basket
function triggerAddToCart(productId, buttonElement) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  // Add to state
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  // 3D Flying product-to-cart animation
  animateFlyingProduct(buttonElement, product.image);

  // Update UI totals and drawer items
  updateCartUI();
}

function animateFlyingProduct(button, imgSrc) {
  const cartTrigger = document.getElementById("cartTrigger");
  if (!cartTrigger) return;

  // Create temporary clone image
  const imgClone = document.createElement("img");
  imgClone.src = imgSrc;
  imgClone.className = "flying-product-cart";
  
  // Set initial position at clicked button coordinates
  const btnRect = button.getBoundingClientRect();
  imgClone.style.left = btnRect.left + "px";
  imgClone.style.top = btnRect.top + "px";
  document.body.appendChild(imgClone);

  const cartRect = cartTrigger.getBoundingClientRect();

  // Perform translation curves using requestAnimationFrame / timeouts
  setTimeout(() => {
    imgClone.style.transform = `translate(${cartRect.left - btnRect.left}px, ${cartRect.top - btnRect.top}px) scale(0.1)`;
    imgClone.style.opacity = "0.2";
  }, 50);

  // Clean up and animate cart bounce badge
  setTimeout(() => {
    imgClone.remove();
    cartTrigger.classList.add("bounce-anim");
    setTimeout(() => cartTrigger.classList.remove("bounce-anim"), 400);
  }, 850);
}

function updateCartUI() {
  const badge = document.getElementById("cartCountBadge");
  const itemsWrapper = document.getElementById("cartItemsWrapper");
  const footer = document.getElementById("cartFooter");
  
  // Calculate total count
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (badge) badge.textContent = count;

  if (cart.length === 0) {
    if (itemsWrapper) {
      itemsWrapper.innerHTML = `
        <div class="empty-cart-message">
          <span class="empty-cart-icon">🛒</span>
          <p>Your basket is currently empty.</p>
          <button class="btn btn-primary btn-sm" onclick="toggleCartDrawer()">Explore Bakery Catalog</button>
        </div>
      `;
    }
    if (footer) footer.classList.add("hidden");
    return;
  }

  if (footer) footer.classList.remove("hidden");

  // Render basket list
  if (itemsWrapper) {
    itemsWrapper.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <span class="price">₹${item.price.toFixed(2)}</span>
        </div>
        <div class="cart-qty-ctrl">
          <button onclick="updateQty('${item.id}', -1)" aria-label="Decrease quantity">-</button>
          <span>${item.quantity}</span>
          <button onclick="updateQty('${item.id}', 1)" aria-label="Increase quantity">+</button>
        </div>
        <button class="cart-item-remove-btn" onclick="removeFromCart('${item.id}')" aria-label="Remove item">
          🗑️
        </button>
      </div>
    `).join("");
  }

  // Calculate pricing subtotals
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountVal = subtotal * (promoDiscount / 100);
  const total = subtotal - discountVal;

  document.getElementById("cartSubtotal").textContent = `₹${subtotal.toFixed(2)}`;
  
  const discountLine = document.getElementById("discountLine");
  if (promoDiscount > 0 && discountLine) {
    discountLine.classList.remove("hidden");
    document.getElementById("cartDiscount").textContent = `-₹${discountVal.toFixed(2)}`;
  } else if (discountLine) {
    discountLine.classList.add("hidden");
  }

  document.getElementById("cartTotal").textContent = `₹${total.toFixed(2)}`;
  
  // Bind hover actions to new buttons
  const cursor = document.getElementById("customCursor");
  if (cursor && document.body.classList.contains("custom-cursor-active")) {
    document.querySelectorAll(".cart-qty-ctrl button, .cart-item-remove-btn").forEach(btn => {
      btn.addEventListener("mouseenter", () => cursor.classList.add("hover"));
      btn.addEventListener("mouseleave", () => cursor.classList.remove("hover"));
    });
  }
}

function updateQty(productId, amount) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  item.quantity += amount;
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    updateCartUI();
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function toggleCartDrawer() {
  const overlay = document.getElementById("cartDrawerOverlay");
  if (overlay) {
    overlay.classList.toggle("show");
  }
}


// --- EVENT LISTENERS REGISTRATION ---
function setupEventListeners() {
  // Mobile menu button
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("open");
      navLinks.classList.toggle("show");
    });

    // Close mobile links on click
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("open");
        navLinks.classList.remove("show");
      });
    });
  }

  // Active section highlighters
  const sections = document.querySelectorAll("section");
  const navItems = document.querySelectorAll(".nav-links a");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 250)) {
        current = section.getAttribute("id");
      }
    });

    navItems.forEach(item => {
      item.classList.remove("active");
      const href = item.getAttribute("href").substring(1);
      if (href === current || (current === "home" && href === "")) {
        item.classList.add("active");
      }
    });
  });

  // Search button header toggler
  const searchBtn = document.getElementById("headerSearchBtn");
  const searchDropdown = document.getElementById("headerSearchDropdown");
  if (searchBtn && searchDropdown) {
    searchBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      searchDropdown.classList.toggle("show");
    });
    document.addEventListener("click", (e) => {
      if (!searchDropdown.contains(e.target) && e.target !== searchBtn) {
        searchDropdown.classList.remove("show");
      }
    });
  }

  // Header Search Box filter trigger
  const headerSearch = document.getElementById("headerSearchInput");
  const menuSearch = document.getElementById("menuSearchInput");
  if (headerSearch) {
    headerSearch.addEventListener("input", (e) => {
      const text = e.target.value;
      if (menuSearch) menuSearch.value = text;
      // Force render catalog menu view
      renderMenuGrid("all", text, document.getElementById("priceSortSelect").value);
      // Smooth scroll to menu section
      const menuSec = document.getElementById("menu-section");
      if (menuSec) menuSec.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Menu Section filter inputs
  const priceSort = document.getElementById("priceSortSelect");
  if (menuSearch && priceSort) {
    const triggerFilter = () => {
      const activeTab = document.querySelector(".category-tab.active");
      const cat = activeTab ? activeTab.getAttribute("data-category") : "all";
      renderMenuGrid(cat, menuSearch.value, priceSort.value);
    };

    menuSearch.addEventListener("input", triggerFilter);
    priceSort.addEventListener("change", triggerFilter);
  }

  // Category filter tabs
  const catTabs = document.querySelectorAll(".category-tab");
  catTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      catTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const cat = tab.getAttribute("data-category");
      renderMenuGrid(cat, menuSearch ? menuSearch.value : "", priceSort ? priceSort.value : "default");
    });
  });

  // Cart trigger action
  const cartTrigger = document.getElementById("cartTrigger");
  const closeCart = document.getElementById("closeCartBtn");
  const drawerOverlay = document.getElementById("cartDrawerOverlay");
  
  if (cartTrigger) cartTrigger.addEventListener("click", toggleCartDrawer);
  if (closeCart) closeCart.addEventListener("click", toggleCartDrawer);
  if (drawerOverlay) {
    drawerOverlay.addEventListener("click", (e) => {
      if (e.target === drawerOverlay) toggleCartDrawer();
    });
  }

  // Carousel Signature buttons
  const prevSig = document.getElementById("featuredPrevBtn");
  const nextSig = document.getElementById("featuredNextBtn");
  if (prevSig && nextSig) {
    prevSig.addEventListener("click", () => {
      stopSignatureAutoPlay();
      showSignatureSlide(signatureIndex - 1);
      startSignatureAutoPlay();
    });
    nextSig.addEventListener("click", () => {
      stopSignatureAutoPlay();
      showSignatureSlide(signatureIndex + 1);
      startSignatureAutoPlay();
    });
  }

  // Promocode Submission
  const applyPromo = document.getElementById("applyPromoBtn");
  const promoInput = document.getElementById("cartPromoInput");
  const promoMsg = document.getElementById("promoMsg");
  
  if (applyPromo && promoInput && promoMsg) {
    applyPromo.addEventListener("click", () => {
      const code = promoInput.value.trim().toUpperCase();
      if (code === "ROSEWEEKEND") {
        promoDiscount = 15;
        activePromoCode = "ROSEWEEKEND";
        promoMsg.textContent = "Promo Code ROSEWEEKEND applied: 15% Off! 🌹";
        promoMsg.className = "promo-message success";
        updateCartUI();
      } else if (code === "") {
        promoDiscount = 0;
        activePromoCode = "";
        promoMsg.textContent = "";
        updateCartUI();
      } else {
        promoDiscount = 0;
        activePromoCode = "";
        promoMsg.textContent = "Invalid code. Try 'ROSEWEEKEND'!";
        promoMsg.className = "promo-message error";
        updateCartUI();
      }
    });
  }

  // Copy Promo Code from Offers
  document.querySelectorAll(".copy-promo-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-code");
      navigator.clipboard.writeText(code).then(() => {
        const originalText = btn.textContent;
        btn.textContent = "Copied! ✓";
        btn.style.backgroundColor = "var(--text-primary)";
        btn.style.color = "var(--bg-primary)";
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.backgroundColor = "";
          btn.style.color = "";
        }, 2000);
      });
    });
  });

  // Add Combo package direct action
  document.querySelectorAll(".add-combo-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const comboId = btn.getAttribute("data-combo-id");
      if (comboId === "combo-breads-cookies") {
        // Add Garlic Bread and Cookies to cart
        const bread = PRODUCTS.find(p => p.id === "bread-garlic");
        const cookie = PRODUCTS.find(p => p.id === "cookie-chip");
        if (bread && cookie) {
          cart.push({ ...bread, quantity: 1, price: 480.00 }); // Custom combo prices
          cart.push({ ...cookie, quantity: 1, price: 960.00 });
          updateCartUI();
          toggleCartDrawer();
        }
      }
    });
  });

  // Custom cake builder form handlers & swatches
  const customCakeForm = document.getElementById("customCakeForm");
  const fileInput = document.getElementById("cakeImage");
  const fileNameLabel = document.getElementById("fileNameLabel");
  const customOrderSuccess = document.getElementById("customOrderSuccess");

  if (fileInput && fileNameLabel) {
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) fileNameLabel.textContent = file.name;
      else fileNameLabel.textContent = "Choose File / Sketch...";
    });
  }

  // Swatches Selection
  const swatches = document.querySelectorAll(".color-swatch");
  const colorInput = document.getElementById("selectedCakeColor");
  const colorNameLabel = document.getElementById("selectedColorName");
  swatches.forEach(swatch => {
    swatch.addEventListener("click", () => {
      swatches.forEach(s => s.classList.remove("active"));
      swatch.classList.add("active");
      const hex = swatch.getAttribute("data-color");
      const name = swatch.getAttribute("data-color-name");
      if (colorInput) colorInput.value = hex;
      if (colorNameLabel) colorNameLabel.textContent = name;
      updateCakePreview();
    });
  });

  // Watch other form controls for real-time updates
  const previewTriggers = ["cakeFlavor", "cakeFrosting", "cakeSizeTiers", "cakeShape", "cakeTheme", "cakeMessage"];
  previewTriggers.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("change", updateCakePreview);
      el.addEventListener("input", updateCakePreview);
    }
  });

  if (customCakeForm && customOrderSuccess) {
    customCakeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      // Get values
      const flavorVal = document.getElementById("cakeFlavor").value;
      const frostingVal = document.getElementById("cakeFrosting").value;
      const sizeTiersVal = document.getElementById("cakeSizeTiers").value;
      const shapeVal = document.getElementById("cakeShape").value;
      const colorVal = document.getElementById("selectedCakeColor").value;
      const colorName = document.getElementById("selectedColorName").textContent;
      const themeVal = document.getElementById("cakeTheme").value;
      const dateVal = document.getElementById("cakeDeliveryDate").value;
      const timeVal = document.getElementById("cakeDeliveryTime").value;
      const messageVal = document.getElementById("cakeMessage").value;
      const detailsVal = document.getElementById("cakeDetails").value;
      const priceText = document.getElementById("cakeTotalPrice").textContent;
      const priceVal = parseFloat(priceText.replace(/[₹$]/g, "").replace(/,/g, "")) || 2400.00;

      // Create request object
      const customRequest = {
        id: "CR-" + Date.now(),
        flavor: flavorVal,
        frosting: frostingVal,
        sizeTiers: sizeTiersVal,
        shape: shapeVal,
        colorHex: colorVal,
        colorName: colorName,
        theme: themeVal,
        deliveryDate: dateVal,
        deliveryTime: timeVal,
        message: messageVal,
        specialInstructions: detailsVal,
        price: priceVal,
        status: "Pending", // Pending, Approved, Rejected
        createdAt: new Date().toISOString()
      };

      // Save to localStorage
      const savedRequests = JSON.parse(localStorage.getItem("premiumbakers_custom_requests") || "[]");
      savedRequests.push(customRequest);
      localStorage.setItem("premiumbakers_custom_requests", JSON.stringify(savedRequests));

      // Show Success UI
      customCakeForm.classList.add("hidden");
      customOrderSuccess.classList.remove("hidden");
    });
    
    const resetCustomFormBtn = document.getElementById("resetCustomFormBtn");
    if (resetCustomFormBtn) {
      resetCustomFormBtn.addEventListener("click", () => {
        customCakeForm.reset();
        if (fileNameLabel) fileNameLabel.textContent = "Choose File / Sketch...";
        swatches.forEach(s => s.classList.remove("active"));
        const firstSwatch = swatches[0];
        if (firstSwatch) {
          firstSwatch.classList.add("active");
          if (colorInput) colorInput.value = firstSwatch.getAttribute("data-color");
          if (colorNameLabel) colorNameLabel.textContent = firstSwatch.getAttribute("data-color-name");
        }
        updateCakePreview();
        customOrderSuccess.classList.add("hidden");
        customCakeForm.classList.remove("hidden");
      });
    }
  }

  // Trigger initial preview setup
  setTimeout(updateCakePreview, 500);

  // Quick message contact form
  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");
  if (contactForm && contactSuccess) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactForm.classList.add("hidden");
      contactSuccess.classList.remove("hidden");
      setTimeout(() => {
        contactForm.reset();
        contactSuccess.classList.add("hidden");
        contactForm.classList.remove("hidden");
      }, 5000);
    });
  }

  // Gallery interactive filters
  const galleryFilters = document.querySelectorAll(".gallery-filter-btn");
  galleryFilters.forEach(btn => {
    btn.addEventListener("click", () => {
      galleryFilters.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      renderGalleryGrid(filter);
    });
  });

  // Lightbox Navigation Close
  const closeLb = document.getElementById("lightboxClose");
  const prevLb = document.getElementById("lightboxPrev");
  const nextLb = document.getElementById("lightboxNext");
  const lbOverlay = document.getElementById("lightboxModal");

  if (closeLb) closeLb.addEventListener("click", closeLightbox);
  if (prevLb) prevLb.addEventListener("click", () => navigateLightbox(-1));
  if (nextLb) nextLb.addEventListener("click", () => navigateLightbox(1));
  if (lbOverlay) {
    lbOverlay.addEventListener("click", (e) => {
      if (e.target === lbOverlay) closeLightbox();
    });
  }

  // Keyboard controls for Lightbox
  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("lightboxModal");
    if (modal && !modal.classList.contains("hidden")) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") navigateLightbox(-1);
      else if (e.key === "ArrowRight") navigateLightbox(1);
    }
  });

  // Checkout Wizard Pipeline
  const proceedBtn = document.getElementById("proceedToCheckoutBtn");
  const checkoutOverlay = document.getElementById("checkoutModalOverlay");
  const closeCheckout = document.getElementById("closeCheckoutBtn");

  if (proceedBtn && checkoutOverlay) {
    proceedBtn.addEventListener("click", () => {
      toggleCartDrawer();
      openCheckoutModal();
    });
  }
  if (closeCheckout) closeCheckout.addEventListener("click", closeCheckoutModal);

  // Step 1 Form Submit -> go to Step 2
  const deliveryForm = document.getElementById("deliveryForm");
  if (deliveryForm) {
    deliveryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      currentCheckoutStep = 2;
      transitionCheckoutStep(1, 2);
    });
  }

  // Step 2 Form Submit -> execute secure payment and confirmation receipt
  const paymentForm = document.getElementById("paymentForm");
  const payBtn = document.getElementById("paySubmitBtn");
  if (paymentForm) {
    paymentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const spinner = payBtn.querySelector(".btn-spinner");
      const text = payBtn.querySelector(".btn-text");
      
      if (spinner && text) {
        spinner.classList.remove("hidden");
        text.textContent = "Processing Transaction...";
        payBtn.disabled = true;
      }

      // Simulate network request to payment processor
      setTimeout(() => {
        if (spinner && text) {
          spinner.classList.add("hidden");
          text.textContent = "Authorize & Pay Securely";
          payBtn.disabled = false;
        }
        
        currentCheckoutStep = 3;
        transitionCheckoutStep(2, 3);
        generateReceipt();
        startOrderTrackingMilestones();
      }, 2500);
    });
  }

  // Format Card Expiry MM/YY and Card number spacings
  const cardNum = document.getElementById("cardNum");
  const cardExpiry = document.getElementById("cardExpiry");

  if (cardNum) {
    cardNum.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, '');
      let formatted = "";
      for (let i = 0; i < val.length; i++) {
        if (i > 0 && i % 4 === 0) formatted += " ";
        formatted += val[i];
      }
      e.target.value = formatted.substring(0, 19);
    });
  }

  if (cardExpiry) {
    cardExpiry.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, '');
      if (val.length > 2) {
        e.target.value = val.substring(0, 2) + "/" + val.substring(2, 4);
      } else {
        e.target.value = val;
      }
    });
  }

  // Finish checkout button
  const finishBtn = document.getElementById("finishCheckoutBtn");
  if (finishBtn) {
    finishBtn.addEventListener("click", () => {
      closeCheckoutModal();
      // Reset cart basket state
      cart = [];
      updateCartUI();
    });
  }

  // Custom Cursor Option toggling
  const cursorToggle = document.getElementById("cursorToggle");
  if (cursorToggle) {
    cursorToggle.addEventListener("click", () => {
      if (document.body.classList.contains("custom-cursor-active")) {
        document.body.classList.remove("custom-cursor-active");
        localStorage.setItem("customCursorPref", "disabled");
      } else {
        document.body.classList.add("custom-cursor-active");
        localStorage.setItem("customCursorPref", "active");
        initCustomCursor();
      }
    });
  }

  // Fresh bakery steam trigger hover actions
  setTimeout(() => {
    document.querySelectorAll(".best-seller-card, .product-card, .featured-slide-img, .primary-image").forEach(item => {
      item.addEventListener("mouseenter", () => {
        triggerSteamEffect(item);
      });
    });
  }, 3000);

  // Product Details Modal Event Listeners
  const closeDetailsBtn = document.getElementById("closeProductDetailsBtn");
  if (closeDetailsBtn) {
    closeDetailsBtn.addEventListener("click", closeProductDetailsModal);
  }

  const detailsOverlay = document.getElementById("productDetailsModalOverlay");
  if (detailsOverlay) {
    detailsOverlay.addEventListener("click", (e) => {
      if (e.target === detailsOverlay) closeProductDetailsModal();
    });
  }

  // Details Quantity selectors
  const detailMinus = document.getElementById("detailQtyMinus");
  const detailPlus = document.getElementById("detailQtyPlus");
  const detailInput = document.getElementById("detailQtyInput");
  if (detailMinus && detailPlus && detailInput) {
    detailMinus.addEventListener("click", () => {
      let val = parseInt(detailInput.value) || 1;
      if (val > 1) detailInput.value = val - 1;
    });
    detailPlus.addEventListener("click", () => {
      let val = parseInt(detailInput.value) || 1;
      detailInput.value = val + 1;
    });
  }

  // Review stars selector initialization
  initReviewFormStars();

  // Review form submit handler
  const reviewForm = document.getElementById("submitReviewForm");
  if (reviewForm) {
    reviewForm.addEventListener("submit", handleReviewSubmit);
  }
}


// --- CHECKOUT FLOW UTILITIES ---
function openCheckoutModal() {
  const modal = document.getElementById("checkoutModalOverlay");
  const step1 = document.getElementById("checkoutStep1");
  const step2 = document.getElementById("checkoutStep2");
  const step3 = document.getElementById("checkoutStep3");
  const ind1 = document.getElementById("step1Indicator");
  const ind2 = document.getElementById("step2Indicator");
  const ind3 = document.getElementById("step3Indicator");

  // Reset steps positions
  currentCheckoutStep = 1;
  step1.classList.remove("hidden");
  step2.classList.add("hidden");
  step3.classList.add("hidden");
  ind1.classList.add("active");
  ind2.classList.remove("active");
  ind3.classList.remove("active");

  // Load totals payable
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountVal = subtotal * (promoDiscount / 100);
  const total = subtotal - discountVal;
  document.getElementById("paymentAmountDisplay").textContent = `₹${total.toFixed(2)}`;

  modal.classList.remove("hidden");
  modal.style.opacity = "0";
  setTimeout(() => modal.style.opacity = "1", 10);
  document.body.style.overflow = "hidden";
}

function closeCheckoutModal() {
  const modal = document.getElementById("checkoutModalOverlay");
  if (modal) {
    modal.style.opacity = "0";
    setTimeout(() => {
      modal.classList.add("hidden");
      document.body.style.overflow = "";
    }, 400);
  }
  
  if (currentTrackingInterval) {
    clearInterval(currentTrackingInterval);
  }
}

function transitionCheckoutStep(from, to) {
  const fromContent = document.getElementById(`checkoutStep${from}`);
  const toContent = document.getElementById(`checkoutStep${to}`);
  const indicator = document.getElementById(`step${to}Indicator`);

  if (fromContent && toContent) {
    fromContent.style.opacity = "0";
    setTimeout(() => {
      fromContent.classList.add("hidden");
      toContent.classList.remove("hidden");
      toContent.style.opacity = "0";
      setTimeout(() => toContent.style.opacity = "1", 10);
      if (indicator) indicator.classList.add("active");
    }, 400);
  }
}

// Render final purchase receipt
function generateReceipt() {
  const orderId = "RR-2026-" + Math.floor(1000 + Math.random() * 9000);
  document.getElementById("confirmedOrderId").textContent = "#" + orderId;
  
  const name = document.getElementById("custName").value;
  const email = document.getElementById("custEmail") ? document.getElementById("custEmail").value : "hello@example.com";
  const phone = document.getElementById("custPhone") ? document.getElementById("custPhone").value : "+1 (555) 123-4567";
  const address = document.getElementById("custAddress").value;
  const city = document.getElementById("custCity").value;
  const zip = document.getElementById("custZip") ? document.getElementById("custZip").value : "10014";
  
  document.getElementById("receiptAddress").textContent = `${name}, ${address}, ${city}`;

  const itemsList = document.getElementById("receiptItemsList");
  if (itemsList) {
    itemsList.innerHTML = cart.map(item => `
      <div class="receipt-item-line">
        <span>${item.name} (x${item.quantity})</span>
        <span>₹${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    `).join("");
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountVal = subtotal * (promoDiscount / 100);
  const total = subtotal - discountVal;

  document.getElementById("receiptTotal").textContent = `₹${total.toFixed(2)}`;

  // Save order to localStorage database
  const orderItems = cart.map(item => ({
    id: item.id,
    name: item.name,
    price: item.price,
    quantity: item.quantity
  }));

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const deliveryDateFormatted = tomorrow.toISOString().split("T")[0];

  const newOrder = {
    id: orderId,
    customerName: name,
    customerEmail: email,
    customerPhone: phone,
    customerAddress: `${address}, ${city}, NY ${zip}`,
    items: orderItems,
    subtotal: subtotal,
    discount: discountVal,
    total: total,
    status: "Placed", // Placed, Baking, Decoration, Ready, Delivered
    logisticsStatus: "Pending Dispatch", // Pending Dispatch, Out for Delivery, Delivered
    driverAssigned: "Unassigned",
    deliveryDate: deliveryDateFormatted,
    deliveryTimeSlot: "Evening (4:00 PM - 8:00 PM)",
    createdAt: new Date().toISOString()
  };

  const savedOrders = JSON.parse(localStorage.getItem("premiumbakers_orders") || "[]");
  savedOrders.unshift(newOrder);
  localStorage.setItem("premiumbakers_orders", JSON.stringify(savedOrders));

  // Sync to customer profiles
  updateCustomerProfileInLocalStorage(name, email, phone, total);
}

// Simulates live progress updates of baking and logistics delivery
function startOrderTrackingMilestones() {
  const step1 = document.getElementById("trackStep1");
  const step2 = document.getElementById("trackStep2");
  const step3 = document.getElementById("trackStep3");
  const step4 = document.getElementById("trackStep4");
  const progressLine = document.getElementById("trackerProgressLine");

  // Reset tracking UI
  step2.classList.remove("completed");
  step3.classList.remove("completed");
  step4.classList.remove("completed");
  progressLine.style.width = "0%";

  if (currentTrackingInterval) clearInterval(currentTrackingInterval);

  let secondsElapsed = 0;

  currentTrackingInterval = setInterval(() => {
    secondsElapsed += 1;

    // Placed (immediate)
    if (secondsElapsed === 1) {
      step1.classList.add("completed");
      progressLine.style.width = "15%";
    }
    // Baking (Starts after 4s)
    else if (secondsElapsed === 5) {
      step2.classList.add("completed");
      progressLine.style.width = "48%";
    }
    // Out for delivery (Starts after 12s)
    else if (secondsElapsed === 13) {
      step3.classList.add("completed");
      progressLine.style.width = "82%";
    }
    // Arrived (Complete after 20s)
    else if (secondsElapsed === 21) {
      step4.classList.add("completed");
      progressLine.style.width = "100%";
      clearInterval(currentTrackingInterval);
    }
  }, 1000);
}

// --- PRODUCT DETAILS MODAL LOGIC ---
let activeProductIdForReview = null;

function openProductDetails(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  activeProductIdForReview = id;
  
  // Set modal elements
  document.getElementById("detailProductImage").src = product.image;
  document.getElementById("detailProductImage").alt = product.name;
  document.getElementById("detailProductCategory").textContent = product.category.replace("-", " ");
  document.getElementById("detailProductName").textContent = product.name;
  
  // Stars and Rating
  const starsString = "★".repeat(Math.round(product.rating)) + "☆".repeat(5 - Math.round(product.rating));
  document.getElementById("detailProductStars").textContent = starsString;
  document.getElementById("detailProductRating").textContent = product.rating.toFixed(1);
  
  const reviewsCount = product.reviews ? product.reviews.length : 0;
  document.getElementById("detailProductReviewCount").textContent = `(${reviewsCount} Review${reviewsCount !== 1 ? 's' : ''})`;
  
  document.getElementById("detailProductDescription").textContent = product.description;
  document.getElementById("detailProductIngredients").textContent = product.ingredients || "Wheat flour, organic sugar, butter, cream, natural flavors.";
  document.getElementById("detailProductAllergens").textContent = product.allergens || "Gluten, Dairy (varies by custom order)";
  document.getElementById("detailProductPrice").textContent = `₹${product.price.toFixed(2)}`;
  
  // Set Qty to 1
  document.getElementById("detailQtyInput").value = 1;
  
  // Populate Reviews List
  populateProductReviews(product);
  
  // Setup Add to Cart click
  const buyBtn = document.getElementById("detailAddToCartBtn");
  buyBtn.onclick = () => {
    const qty = parseInt(document.getElementById("detailQtyInput").value) || 1;
    addToCartWithQty(product.id, qty);
    closeProductDetailsModal();
  };
  
  // Show Modal
  document.getElementById("productDetailsModalOverlay").classList.add("show");
  
  // Reset star rating selector in form to 5 stars
  setFormStarsSelection(5);
}

function closeProductDetailsModal() {
  document.getElementById("productDetailsModalOverlay").classList.remove("show");
  activeProductIdForReview = null;
}

function populateProductReviews(product) {
  const container = document.getElementById("detailReviewsList");
  if (!container) return;
  
  if (!product.reviews || product.reviews.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem; color: #888;">
        <p>No reviews yet. Be the first to share your thoughts!</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = product.reviews.map(review => {
    const stars = "★".repeat(review.stars) + "☆".repeat(5 - review.stars);
    return `
      <div class="review-comment-card">
        <div class="review-comment-header">
          <span class="review-comment-user">👤 ${review.name}</span>
          <span class="review-comment-stars">${stars}</span>
        </div>
        <p class="review-comment-text">"${review.text}"</p>
      </div>
    `;
  }).join("");
}

// Add review stars click behavior
function initReviewFormStars() {
  const starSpans = document.querySelectorAll("#reviewStarsSelect span");
  starSpans.forEach(span => {
    span.addEventListener("click", () => {
      const val = parseInt(span.getAttribute("data-value"));
      setFormStarsSelection(val);
    });
  });
}

function setFormStarsSelection(val) {
  const starSpans = document.querySelectorAll("#reviewStarsSelect span");
  starSpans.forEach(span => {
    const spanVal = parseInt(span.getAttribute("data-value"));
    if (spanVal <= val) {
      span.classList.add("active");
    } else {
      span.classList.remove("active");
    }
  });
  // Store the selected rating value on the container
  document.getElementById("reviewStarsSelect").setAttribute("data-selected-rating", val);
}

function handleReviewSubmit(e) {
  e.preventDefault();
  if (!activeProductIdForReview) return;
  
  const nameInput = document.getElementById("reviewName");
  const commentInput = document.getElementById("reviewComment");
  const ratingVal = parseInt(document.getElementById("reviewStarsSelect").getAttribute("data-selected-rating")) || 5;
  
  const product = PRODUCTS.find(p => p.id === activeProductIdForReview);
  if (!product) return;
  
  // Create review
  const newReview = {
    name: nameInput.value,
    stars: ratingVal,
    text: commentInput.value
  };
  
  if (!product.reviews) product.reviews = [];
  product.reviews.unshift(newReview);
  
  // Recalculate average rating
  const totalStars = product.reviews.reduce((acc, curr) => acc + curr.stars, 0);
  product.rating = totalStars / product.reviews.length;
  
  // Persist update in PRODUCTS to LocalStorage
  saveProductsToLocalStorage();
  
  // Update view
  populateProductReviews(product);
  
  // Update details page metrics
  const reviewsCount = product.reviews.length;
  document.getElementById("detailProductReviewCount").textContent = `(${reviewsCount} Review${reviewsCount !== 1 ? 's' : ''})`;
  document.getElementById("detailProductRating").textContent = product.rating.toFixed(1);
  const starsString = "★".repeat(Math.round(product.rating)) + "☆".repeat(5 - Math.round(product.rating));
  document.getElementById("detailProductStars").textContent = starsString;
  
  // Refresh main catalog grid and best sellers
  const activeTab = document.querySelector(".category-tab.active");
  const cat = activeTab ? activeTab.getAttribute("data-category") : "all";
  const searchInput = document.getElementById("menuSearchInput");
  const priceSortInput = document.getElementById("priceSortSelect");
  renderMenuGrid(cat, searchInput ? searchInput.value : "", priceSortInput ? priceSortInput.value : "default");
  renderBestSellers();
  renderSignatureCarousel();
  
  // Reset form
  document.getElementById("submitReviewForm").reset();
  setFormStarsSelection(5);
}

function addToCartWithQty(id, qty) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  
  const cartItem = cart.find(item => item.id === id);
  if (cartItem) {
    cartItem.quantity += qty;
  } else {
    cart.push({ ...product, quantity: qty });
  }
  
  updateCartUI();
  
  // Bounce animation on cart badge
  const badge = document.getElementById("cartCountBadge");
  if (badge) {
    badge.classList.remove("bounce-anim");
    void badge.offsetWidth; // trigger reflow
    badge.classList.add("bounce-anim");
  }
}

function saveProductsToLocalStorage() {
  localStorage.setItem("premiumbakers_products", JSON.stringify(PRODUCTS));
}

function loadProductsFromLocalStorage() {
  const saved = localStorage.getItem("premiumbakers_products");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      // Map loaded ratings, reviews and custom additions to PRODUCTS
      parsed.forEach(savedProd => {
        const prod = PRODUCTS.find(p => p.id === savedProd.id);
        if (prod) {
          prod.rating = savedProd.rating;
          prod.reviews = savedProd.reviews;
          prod.price = savedProd.price; // Persist edited prices
        } else {
          // If the product is not in memory (newly created), push it!
          PRODUCTS.push(savedProd);
        }
      });
    } catch (e) {
      console.error("Error loading products from local storage", e);
    }
  }
}

// --- CUSTOM CAKE BUILDER LIVE PREVIEW & PRICING ---
function updateCakePreview() {
  const flavor = document.getElementById("cakeFlavor") ? document.getElementById("cakeFlavor").value : "vanilla-strawberry";
  const frosting = document.getElementById("cakeFrosting") ? document.getElementById("cakeFrosting").value : "buttercream";
  const sizeTiers = document.getElementById("cakeSizeTiers") ? document.getElementById("cakeSizeTiers").value : "0.5kg-1t";
  const shape = document.getElementById("cakeShape") ? document.getElementById("cakeShape").value : "round";
  const color = document.getElementById("selectedCakeColor") ? document.getElementById("selectedCakeColor").value : "#FAF5F0";
  const theme = document.getElementById("cakeTheme") ? document.getElementById("cakeTheme").value : "minimalist";
  const message = document.getElementById("cakeMessage") ? document.getElementById("cakeMessage").value : "";

  // 1. Calculate Prices
  let basePrice = 2400.00;
  if (sizeTiers === "1.0kg-1t") basePrice = 3600.00;
  else if (sizeTiers === "2.0kg-2t") basePrice = 6000.00;
  else if (sizeTiers === "3.0kg-2t") basePrice = 8800.00;
  else if (sizeTiers === "5.0kg-3t") basePrice = 14400.00;

  let flavorPrice = 0.00;
  if (flavor === "red-velvet" || flavor === "chocolate-fudge") flavorPrice += 400.00;
  else if (flavor === "black-forest") flavorPrice += 240.00;
  else if (flavor === "lemon-berry") flavorPrice += 320.00;

  if (frosting === "cream-cheese") flavorPrice += 240.00;
  else if (frosting === "chocolate-ganache") flavorPrice += 320.00;
  else if (frosting === "fondant") flavorPrice += 640.00;

  let themePrice = 0.00;
  if (theme === "floral") themePrice = 960.00;
  else if (theme === "kids") themePrice = 640.00;
  else if (theme === "gold-leaf") themePrice = 1600.00;
  else if (theme === "galactic") themePrice = 1200.00;

  const totalPrice = basePrice + flavorPrice + themePrice;

  // Update prices in HTML
  const basePriceEl = document.getElementById("cakeBasePrice");
  const flavorPriceEl = document.getElementById("cakeFlavorPrice");
  const themePriceEl = document.getElementById("cakeThemePrice");
  const totalPriceEl = document.getElementById("cakeTotalPrice");

  if (basePriceEl) basePriceEl.textContent = `₹${basePrice.toFixed(2)}`;
  if (flavorPriceEl) flavorPriceEl.textContent = `₹${flavorPrice.toFixed(2)}`;
  if (themePriceEl) themePriceEl.textContent = `₹${themePrice.toFixed(2)}`;
  if (totalPriceEl) totalPriceEl.textContent = `₹${totalPrice.toFixed(2)}`;

  // 2. Visual Stacking (Tiers visibility and translate transform)
  const tier1 = document.getElementById("previewTier1");
  const tier2 = document.getElementById("previewTier2");
  const tier3 = document.getElementById("previewTier3");
  const candle = document.getElementById("previewCandle");

  let tiersCount = 1;
  if (sizeTiers.includes("-2t")) tiersCount = 2;
  else if (sizeTiers.includes("-3t")) tiersCount = 3;

  if (tiersCount === 1) {
    if (tier1) {
      tier1.style.display = "block";
      tier1.setAttribute("transform", "translate(0, 150)");
    }
    if (tier2) tier2.style.display = "none";
    if (tier3) tier3.style.display = "none";
    if (candle) {
      candle.setAttribute("transform", "translate(0, 150)");
    }
  } else if (tiersCount === 2) {
    if (tier1) {
      tier1.style.display = "block";
      tier1.setAttribute("transform", "translate(0, 75)");
    }
    if (tier2) {
      tier2.style.display = "block";
      tier2.setAttribute("transform", "translate(0, 75)");
    }
    if (tier3) tier3.style.display = "none";
    if (candle) {
      candle.setAttribute("transform", "translate(0, 75)");
    }
  } else if (tiersCount === 3) {
    if (tier1) {
      tier1.style.display = "block";
      tier1.setAttribute("transform", "translate(0, 0)");
    }
    if (tier2) {
      tier2.style.display = "block";
      tier2.setAttribute("transform", "translate(0, 0)");
    }
    if (tier3) {
      tier3.style.display = "block";
      tier3.setAttribute("transform", "translate(0, 0)");
    }
    if (candle) {
      candle.setAttribute("transform", "translate(0, 0)");
    }
  }

  // 3. Coloring the Tiers
  // Set top surfaces to Selected Color, set side surfaces to Darkened Color
  const sideColor = lightenDarkenColor(color, -25);
  const pipingColor = lightenDarkenColor(color, 20);

  document.querySelectorAll(".cake-top-color").forEach(el => el.setAttribute("fill", color));
  document.querySelectorAll(".cake-side-color").forEach(el => el.setAttribute("fill", sideColor));
  document.querySelectorAll(".piping-color").forEach(el => el.setAttribute("stroke", pipingColor));

  // 4. Custom Message
  const textEl = document.getElementById("previewMessageText");
  if (textEl) {
    textEl.textContent = message.trim();
    // Adjust font size based on length
    if (message.length > 25) {
      textEl.setAttribute("font-size", "5.5");
    } else if (message.length > 15) {
      textEl.setAttribute("font-size", "6.5");
    } else {
      textEl.setAttribute("font-size", "7.5");
    }
  }

  // 5. Themes & Decorations
  const decGroup = document.getElementById("previewDecorations");
  if (decGroup) {
    decGroup.innerHTML = ""; // Clear old decors
    if (candle) candle.style.display = "none";

    if (theme === "floral") {
      // Draw roses on the top tier top surface
      // Rose 1
      decGroup.innerHTML += `<circle cx="170" cy="100" r="7" fill="#c83e58" />`;
      decGroup.innerHTML += `<path d="M 165 96 Q 170 93 175 96" fill="none" stroke="#fff" stroke-width="1.5" />`;
      // Rose 2
      decGroup.innerHTML += `<circle cx="230" cy="100" r="7" fill="#e05c72" />`;
      decGroup.innerHTML += `<path d="M 225 96 Q 230 93 235 96" fill="none" stroke="#fff" stroke-width="1.5" />`;
      // Leaves
      decGroup.innerHTML += `<path d="M 160 102 Q 155 106 163 108 Z" fill="#4caf50" />`;
      decGroup.innerHTML += `<path d="M 235 102 Q 240 106 232 108 Z" fill="#4caf50" />`;
    } else if (theme === "kids") {
      // Birthday Theme: Show Candle!
      if (candle) candle.style.display = "block";
      // Draw multi-colored sprinkles on the side of top tier
      decGroup.innerHTML += `<rect x="160" y="120" width="2" height="6" rx="1" fill="#ffeb3b" transform="rotate(30, 160, 120)" />`;
      decGroup.innerHTML += `<rect x="230" y="130" width="2" height="6" rx="1" fill="#03a9f4" transform="rotate(-40, 230, 130)" />`;
      decGroup.innerHTML += `<rect x="180" y="140" width="2" height="6" rx="1" fill="#e91e63" transform="rotate(15, 180, 140)" />`;
      decGroup.innerHTML += `<rect x="210" y="115" width="2" height="6" rx="1" fill="#4caf50" transform="rotate(-15, 210, 115)" />`;
      decGroup.innerHTML += `<rect x="150" y="135" width="2" height="6" rx="1" fill="#9c27b0" transform="rotate(45, 150, 135)" />`;
      decGroup.innerHTML += `<rect x="240" y="125" width="2" height="6" rx="1" fill="#ff9800" transform="rotate(-60, 240, 125)" />`;
    } else if (theme === "gold-leaf") {
      // Golden leaf spots
      decGroup.innerHTML += `<polygon points="155,110 165,115 160,125 150,118" fill="#ffd700" opacity="0.9" />`;
      decGroup.innerHTML += `<polygon points="225,120 235,112 245,125 238,135 228,128" fill="#ffd700" opacity="0.9" />`;
      decGroup.innerHTML += `<polygon points="180,110 188,105 195,112 186,118" fill="#ffd700" opacity="0.8" />`;
      decGroup.innerHTML += `<polygon points="175,130 182,138 170,140" fill="#ffd700" opacity="0.9" />`;
    } else if (theme === "galactic") {
      // Tiny white stars & sparkles
      decGroup.innerHTML += `<circle cx="165" cy="115" r="1.5" fill="#fff" opacity="0.8" />`;
      decGroup.innerHTML += `<circle cx="235" cy="125" r="1.5" fill="#fff" opacity="0.8" />`;
      decGroup.innerHTML += `<circle cx="190" cy="135" r="1.5" fill="#fff" opacity="0.9" />`;
      decGroup.innerHTML += `<circle cx="215" cy="110" r="1.5" fill="#fff" opacity="0.9" />`;
      // Sparkle polygons
      decGroup.innerHTML += `<polygon points="175,125 177,121 179,125 177,129" fill="#e0f7fa" />`;
      decGroup.innerHTML += `<polygon points="220,135 222,131 224,135 222,139" fill="#e0f7fa" />`;
    }
  }

  // 6. Shapes (Adjust width/curvature to indicate shape difference)
  // Round uses standard curves, square uses more blocky projections, heart has a central depression.
  const topEllipse = document.querySelector("#previewTier1 ellipse");
  if (topEllipse) {
    if (shape === "square") {
      topEllipse.setAttribute("rx", "65");
      topEllipse.setAttribute("ry", "13");
    } else if (shape === "heart") {
      topEllipse.setAttribute("rx", "58");
      topEllipse.setAttribute("ry", "15");
    } else {
      topEllipse.setAttribute("rx", "60");
      topEllipse.setAttribute("ry", "14");
    }
  }
}

// Helper: darken or lighten a hex color
function lightenDarkenColor(col, amt) {
  let usePound = false;
  if (col[0] == "#") {
    col = col.slice(1);
    usePound = true;
  }
  let num = parseInt(col, 16);
  let r = (num >> 16) + amt;
  if (r > 255) r = 255;
  else if (r < 0) r = 0;
  let b = ((num >> 8) & 0x00FF) + amt;
  if (b > 255) b = 255;
  else if (b < 0) b = 0;
  let g = (num & 0x0000FF) + amt;
  if (g > 255) g = 255;
  else if (g < 0) g = 0;
  return (usePound ? "#" : "") + (g | (b << 8) | (r << 16)).toString(16).padStart(6, '0');
}

// --- ADMIN DASHBOARD & DELIVERY MANAGEMENT CONTROLLER ---

// 1. Initial Seeding of LocalStorage Database
function seedMockDatabase() {
  // Seed Orders
  if (!localStorage.getItem("premiumbakers_orders")) {
    const mockOrders = [
      {
        id: "RR-2026-9411",
        customerName: "Sophia Martinez",
        customerEmail: "sophia@example.com",
        customerPhone: "+1 (555) 345-6789",
        customerAddress: "45 Sweet Blossom Lane, New York, NY 10014",
        items: [
          { id: "cake-wedding", name: "Majestic Rose Wedding Cake", price: 14400.00, quantity: 1 }
        ],
        subtotal: 14400.00,
        discount: 0.00,
        total: 14400.00,
        status: "Baking",
        logisticsStatus: "Pending Dispatch",
        driverAssigned: "Unassigned",
        deliveryDate: "2026-06-15",
        deliveryTimeSlot: "Morning (9:00 AM - 12:00 PM)",
        createdAt: "2026-06-14T08:12:00.000Z"
      },
      {
        id: "RR-2026-5812",
        customerName: "James Henderson",
        customerEmail: "james.h@example.com",
        customerPhone: "+1 (555) 765-4321",
        customerAddress: "782 Maple Avenue, Brooklyn, NY 11201",
        items: [
          { id: "pastry-straw", name: "Gourmet Strawberry Pastry", price: 480.00, quantity: 4 },
          { id: "dessert-brownie", name: "Fudge Chocolate Walnut Brownie", price: 360.00, quantity: 2 }
        ],
        subtotal: 2640.00,
        discount: 396.00, // 15% off combo
        total: 2244.00,
        status: "Delivered",
        logisticsStatus: "Delivered",
        driverAssigned: "Alex",
        deliveryDate: "2026-06-13",
        deliveryTimeSlot: "Afternoon (12:00 PM - 4:00 PM)",
        createdAt: "2026-06-13T14:30:00.000Z"
      }
    ];
    localStorage.setItem("premiumbakers_orders", JSON.stringify(mockOrders));
  }

  // Seed Custom Requests
  if (!localStorage.getItem("premiumbakers_custom_requests")) {
    const mockRequests = [
      {
        id: "CR-1718361001",
        flavor: "red-velvet",
        frosting: "cream-cheese",
        sizeTiers: "3.0kg-2t",
        shape: "heart",
        colorHex: "#F4C2C2",
        colorName: "Pastel Pink",
        theme: "floral",
        deliveryDate: "2026-06-18",
        deliveryTime: "evening",
        message: "Happy 10th Anniversary Sweetheart!",
        specialInstructions: "Please make the lettering lavender color.",
        price: 10400.00,
        status: "Pending",
        createdAt: "2026-06-14T09:00:00.000Z"
      }
    ];
    localStorage.setItem("premiumbakers_custom_requests", JSON.stringify(mockRequests));
  }

  // Seed Customers database
  if (!localStorage.getItem("premiumbakers_customers")) {
    const mockCustomers = [
      {
        name: "Sophia Martinez",
        email: "sophia@example.com",
        phone: "+1 (555) 345-6789",
        totalSpent: 14400.00,
        ordersCount: 1,
        loyaltyStatus: "Gold"
      },
      {
        name: "James Henderson",
        email: "james.h@example.com",
        phone: "+1 (555) 765-4321",
        totalSpent: 2244.00,
        ordersCount: 1,
        loyaltyStatus: "Bronze"
      }
    ];
    localStorage.setItem("premiumbakers_customers", JSON.stringify(mockCustomers));
  }
}

// Helper: sync customers when checkout order is placed
function updateCustomerProfileInLocalStorage(name, email, phone, spentAmount) {
  let customers = JSON.parse(localStorage.getItem("premiumbakers_customers") || "[]");
  const existing = customers.find(c => c.email.toLowerCase() === email.toLowerCase());

  if (existing) {
    existing.totalSpent += spentAmount;
    existing.ordersCount += 1;
    existing.loyaltyStatus = calculateLoyaltyStatus(existing.totalSpent);
  } else {
    customers.push({
      name: name,
      email: email,
      phone: phone,
      totalSpent: spentAmount,
      ordersCount: 1,
      loyaltyStatus: calculateLoyaltyStatus(spentAmount)
    });
  }
  localStorage.setItem("premiumbakers_customers", JSON.stringify(customers));
}

function calculateLoyaltyStatus(spent) {
  if (spent >= 350) return "Platinum";
  if (spent >= 150) return "Gold";
  if (spent >= 50) return "Silver";
  return "Bronze";
}

// 2. Admin Portal Init and Event Listeners setup
function initAdminPortalListeners() {
  const adminBtn = document.getElementById("adminPortalBtn");
  const loginOverlay = document.getElementById("adminLoginModalOverlay");
  const closeLoginBtn = document.getElementById("closeAdminLoginBtn");
  const loginForm = document.getElementById("adminLoginForm");
  const exitAdminBtn = document.getElementById("exitAdminBtn");
  const dashboardOverlay = document.getElementById("adminDashboardOverlay");
  
  if (adminBtn) {
    adminBtn.addEventListener("click", () => {
      loginOverlay.classList.remove("hidden");
      loginOverlay.classList.add("show");
    });
  }

  if (closeLoginBtn) {
    closeLoginBtn.addEventListener("click", () => {
      loginOverlay.classList.remove("show");
      loginOverlay.classList.add("hidden");
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = document.getElementById("adminUser").value.trim();
      const pass = document.getElementById("adminPass").value.trim();
      const errorDiv = document.getElementById("adminLoginError");

      if (user === "admin" && pass === "bakeradmin") {
        if (errorDiv) errorDiv.classList.add("hidden");
        loginOverlay.classList.remove("show");
        loginOverlay.classList.add("hidden");
        openAdminDashboard();
      } else {
        if (errorDiv) errorDiv.classList.remove("hidden");
      }
    });
  }

  if (exitAdminBtn) {
    exitAdminBtn.addEventListener("click", () => {
      dashboardOverlay.classList.remove("show");
      dashboardOverlay.classList.add("hidden");
    });
  }

  // Sidebar Tabs Clicking
  const tabButtons = document.querySelectorAll(".admin-nav-item");
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const tabId = btn.getAttribute("data-tab");
      switchAdminTab(tabId);
    });
  });

  // Product CRUD Modal Buttons
  const openAddProdBtn = document.getElementById("openAddProductModalBtn");
  const cancelProdBtn = document.getElementById("cancelProductBtn");
  const crudFormBox = document.getElementById("productCrudFormBox");
  const crudForm = document.getElementById("productCrudForm");

  if (openAddProdBtn) {
    openAddProdBtn.addEventListener("click", () => {
      document.getElementById("crudFormTitle").textContent = "Add New Catalog Product";
      crudForm.reset();
      document.getElementById("crudProductId").value = "";
      crudFormBox.classList.remove("hidden");
    });
  }

  if (cancelProdBtn) {
    cancelProdBtn.addEventListener("click", () => {
      crudFormBox.classList.add("hidden");
    });
  }

  if (crudForm) {
    crudForm.addEventListener("submit", handleProductCrudSubmit);
  }

  const closeInvoiceBtn = document.getElementById("closeInvoiceBtn");
  if (closeInvoiceBtn) {
    closeInvoiceBtn.addEventListener("click", () => {
      document.getElementById("invoiceModalOverlay").classList.remove("show");
      document.getElementById("invoiceModalOverlay").classList.add("hidden");
    });
  }
}

// Switch between dashboard panels
function switchAdminTab(tabId) {
  const contents = document.querySelectorAll(".admin-tab-content");
  contents.forEach(c => c.classList.remove("active"));

  let targetId = "adminContentOverview";
  if (tabId === "orders") targetId = "adminContentOrders";
  else if (tabId === "products") targetId = "adminContentProducts";
  else if (tabId === "custom") targetId = "adminContentCustom";
  else if (tabId === "customers") targetId = "adminContentCustomers";
  else if (tabId === "deliveries") targetId = "adminContentDeliveries";

  const target = document.getElementById(targetId);
  if (target) {
    target.classList.add("active");
    refreshTabContent(tabId);
  }
}

// Refresh active tab contents
function refreshTabContent(tabId) {
  if (tabId === "overview") populateOverviewAnalytics();
  else if (tabId === "orders") populateOrdersTable();
  else if (tabId === "products") populateProductsTable();
  else if (tabId === "custom") populateCustomRequestsTable();
  else if (tabId === "customers") populateCustomersTable();
  else if (tabId === "deliveries") populateDeliveriesTable();
}

function openAdminDashboard() {
  const overlay = document.getElementById("adminDashboardOverlay");
  overlay.classList.remove("hidden");
  overlay.classList.add("show");

  switchAdminTab("overview");
}

// 3. Overview Analytics Populating
function populateOverviewAnalytics() {
  const orders = JSON.parse(localStorage.getItem("premiumbakers_orders") || "[]");
  const requests = JSON.parse(localStorage.getItem("premiumbakers_custom_requests") || "[]");
  
  const revenue = orders.reduce((sum, order) => {
    if (order.status !== "Rejected") return sum + order.total;
    return sum;
  }, 0);

  const activeOrdersCount = orders.filter(o => o.status !== "Delivered" && o.status !== "Rejected").length;
  
  const customPendingCount = requests.filter(r => r.status === "Pending").length;
  const customTotal = requests.length;

  const revEl = document.getElementById("metricTotalRevenue");
  const actEl = document.getElementById("metricActiveOrders");
  const custEl = document.getElementById("metricCustomRequests");
  const pendEl = document.getElementById("metricPendingCustom");

  if (revEl) revEl.textContent = `₹${revenue.toFixed(2)}`;
  if (actEl) actEl.textContent = activeOrdersCount;
  if (custEl) custEl.textContent = customTotal;
  if (pendEl) pendEl.textContent = `${customPendingCount} Pending`;
}

// 4. Orders Table Populating
function populateOrdersTable() {
  const tbody = document.querySelector("#adminOrdersTable tbody");
  if (!tbody) return;

  const orders = JSON.parse(localStorage.getItem("premiumbakers_orders") || "[]");

  if (orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: #888;">No orders placed yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = orders.map(order => {
    const itemsDescription = order.items.map(i => `${i.name} (x${i.quantity})`).join(", ");
    return `
      <tr>
        <td><strong>#${order.id}</strong></td>
        <td>
          <div style="font-weight: 600;">${order.customerName}</div>
          <div style="font-size: 0.8rem; color: #666;">${order.customerPhone}</div>
        </td>
        <td>${order.deliveryDate}</td>
        <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${itemsDescription}">
          ${itemsDescription}
        </td>
        <td><strong>₹${order.total.toFixed(2)}</strong></td>
        <td>
          <select class="glass-select status-select" onchange="changeProductionStatus('${order.id}', this.value)" style="padding: 0.2rem 0.5rem; font-size: 0.85rem; border-radius: 8px;">
            <option value="Placed" ${order.status === 'Placed' ? 'selected' : ''}>Placed</option>
            <option value="Baking" ${order.status === 'Baking' ? 'selected' : ''}>Baking</option>
            <option value="Decoration" ${order.status === 'Decoration' ? 'selected' : ''}>Decoration</option>
            <option value="Ready" ${order.status === 'Ready' ? 'selected' : ''}>Ready for Delivery</option>
            <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
          </select>
        </td>
        <td>
          <span class="status-badge ${order.logisticsStatus.toLowerCase().replace(/ /g, '-')}">${order.logisticsStatus}</span>
        </td>
        <td>
          <button class="table-action-btn" title="View Invoice" onclick="viewOrderInvoice('${order.id}')">📄</button>
          <button class="table-action-btn" title="Cancel Order" onclick="deleteOrder('${order.id}')" style="color: #c62828;">❌</button>
        </td>
      </tr>
    `;
  }).join("");
}

function changeProductionStatus(id, newStatus) {
  let orders = JSON.parse(localStorage.getItem("premiumbakers_orders") || "[]");
  const order = orders.find(o => o.id === id);
  if (order) {
    order.status = newStatus;
    if (newStatus === "Delivered") {
      order.logisticsStatus = "Delivered";
    }
    localStorage.setItem("premiumbakers_orders", JSON.stringify(orders));
    populateOverviewAnalytics();
    populateOrdersTable();
  }
}

function deleteOrder(id) {
  if (confirm(`Are you sure you want to cancel Order #${id}?`)) {
    let orders = JSON.parse(localStorage.getItem("premiumbakers_orders") || "[]");
    orders = orders.filter(o => o.id !== id);
    localStorage.setItem("premiumbakers_orders", JSON.stringify(orders));
    populateOrdersTable();
    populateOverviewAnalytics();
  }
}

// 5. Product CRUD table
function populateProductsTable() {
  const tbody = document.querySelector("#adminProductsTable tbody");
  if (!tbody) return;

  tbody.innerHTML = PRODUCTS.map(prod => `
    <tr>
      <td><img src="${prod.image}" alt="${prod.name}"></td>
      <td><strong>${prod.name}</strong></td>
      <td><span class="detail-category-badge">${prod.category.replace("-", " ")}</span></td>
      <td><strong>₹${prod.price.toFixed(2)}</strong></td>
      <td>★ ${prod.rating.toFixed(1)}</td>
      <td style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
        ${prod.ingredients || 'Vanilla, sugar, butter'}
      </td>
      <td>
        <button class="table-action-btn" title="Edit Product" onclick="editProductRow('${prod.id}')">✏️</button>
        <button class="table-action-btn" title="Delete Product" onclick="deleteProductRow('${prod.id}')" style="color: #c62828;">🗑️</button>
      </td>
    </tr>
  `).join("");
}

function editProductRow(id) {
  const prod = PRODUCTS.find(p => p.id === id);
  if (prod) {
    document.getElementById("crudFormTitle").textContent = "Edit Catalog Product";
    document.getElementById("crudProductId").value = prod.id;
    document.getElementById("crudProductName").value = prod.name;
    document.getElementById("crudProductCategory").value = prod.category;
    document.getElementById("crudProductPrice").value = prod.price;
    document.getElementById("crudProductImage").value = prod.image;
    document.getElementById("crudProductIngredients").value = prod.ingredients || "";
    document.getElementById("crudProductAllergens").value = prod.allergens || "";
    document.getElementById("crudProductDesc").value = prod.description;

    document.getElementById("productCrudFormBox").classList.remove("hidden");
    document.getElementById("productCrudFormBox").scrollIntoView({ behavior: "smooth" });
  }
}

function deleteProductRow(id) {
  if (confirm(`Are you sure you want to delete this product from the catalog?`)) {
    const idx = PRODUCTS.findIndex(p => p.id === id);
    if (idx > -1) {
      PRODUCTS.splice(idx, 1);
      saveProductsToLocalStorage();
      populateProductsTable();
      renderMenuGrid("all");
      renderBestSellers();
      renderSignatureCarousel();
    }
  }
}

function handleProductCrudSubmit(e) {
  e.preventDefault();
  
  const idInput = document.getElementById("crudProductId").value;
  const nameVal = document.getElementById("crudProductName").value;
  const catVal = document.getElementById("crudProductCategory").value;
  const priceVal = parseFloat(document.getElementById("crudProductPrice").value) || 0;
  const imgVal = document.getElementById("crudProductImage").value;
  const ingVal = document.getElementById("crudProductIngredients").value;
  const allVal = document.getElementById("crudProductAllergens").value;
  const descVal = document.getElementById("crudProductDesc").value;

  if (idInput) {
    const prod = PRODUCTS.find(p => p.id === idInput);
    if (prod) {
      prod.name = nameVal;
      prod.category = catVal;
      prod.price = priceVal;
      prod.image = imgVal;
      prod.ingredients = ingVal;
      prod.allergens = allVal;
      prod.description = descVal;
    }
  } else {
    const newProd = {
      id: "cake-added-" + Date.now(),
      name: nameVal,
      category: catVal,
      price: priceVal,
      rating: 5.0,
      description: descVal,
      image: imgVal,
      ingredients: ingVal,
      allergens: allVal,
      reviews: [],
      featured: false
    };
    PRODUCTS.push(newProd);
  }

  saveProductsToLocalStorage();
  document.getElementById("productCrudFormBox").classList.add("hidden");
  populateProductsTable();
  renderMenuGrid("all");
  renderBestSellers();
  renderSignatureCarousel();
}

// 6. Custom Requests Table Populating
function populateCustomRequestsTable() {
  const tbody = document.querySelector("#adminCustomRequestsTable tbody");
  if (!tbody) return;

  const requests = JSON.parse(localStorage.getItem("premiumbakers_custom_requests") || "[]");

  if (requests.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: #888;">No custom design requests submitted yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = requests.map(req => {
    const dateFormatted = req.deliveryDate + " (" + req.deliveryTime + ")";
    const configString = `Flavor: ${req.flavor.replace("-", " ")}, Frosting: ${req.frosting.replace("-", " ")}, Shape: ${req.shape}, Color: ${req.colorName}, Theme: ${req.theme}`;
    return `
      <tr>
        <td><strong>#${req.id.substring(3, 10)}</strong></td>
        <td>
          <div style="font-weight: 600; font-size: 0.9rem;">${configString}</div>
          <div style="font-size: 0.8rem; color: #666; max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            ${req.specialInstructions || 'No special requirements'}
          </div>
        </td>
        <td style="font-style: italic;">"${req.message || 'No text'}"</td>
        <td>${dateFormatted}</td>
        <td><strong>₹${req.price.toFixed(2)}</strong></td>
        <td><span class="status-badge ${req.status.toLowerCase()}">${req.status}</span></td>
        <td>
          ${req.status === 'Pending' ? `
            <div style="display: flex; gap: 0.3rem; align-items: center;">
              <input type="number" id="quote-${req.id}" value="${req.price.toFixed(2)}" step="1" style="width: 65px; padding: 0.2rem; border-radius: 6px; border: 1px solid rgba(0,0,0,0.15); font-weight: 600;" />
              <button class="btn btn-primary btn-sm" onclick="approveCustomRequest('${req.id}')" style="padding: 0.2rem 0.6rem; font-size: 0.8rem;">Approve</button>
              <button class="btn btn-secondary btn-sm" onclick="rejectCustomRequest('${req.id}')" style="padding: 0.2rem 0.6rem; font-size: 0.8rem; background-color: #c62828;">Reject</button>
            </div>
          ` : `Quote Sent`}
        </td>
      </tr>
    `;
  }).join("");
}

function approveCustomRequest(id) {
  let requests = JSON.parse(localStorage.getItem("premiumbakers_custom_requests") || "[]");
  const req = requests.find(r => r.id === id);
  const quotePriceInput = document.getElementById(`quote-${id}`);
  const quotedPrice = quotePriceInput ? parseFloat(quotePriceInput.value) : (req ? req.price : 2400.00);

  if (req) {
    req.status = "Approved";
    req.price = quotedPrice;
    localStorage.setItem("premiumbakers_custom_requests", JSON.stringify(requests));

    // Also transfer to active orders list!
    let orders = JSON.parse(localStorage.getItem("premiumbakers_orders") || "[]");
    const customOrderId = "RR-CUSTOM-" + req.id.substring(3, 8);
    const customItemName = `Custom Cake (Flavor: ${req.flavor.replace("-", " ")}, Tiers: ${req.sizeTiers.split("-")[1].toUpperCase()}, Theme: ${req.theme})`;

    const newOrder = {
      id: customOrderId,
      customerName: "Custom Cake Request Client",
      customerEmail: "custom.cake@example.com",
      customerPhone: "+1 (555) CUSTOM-CAKE",
      customerAddress: "Pick-up / Delivery Scheduled Address",
      items: [
        { id: "custom-cake", name: customItemName, price: quotedPrice, quantity: 1 }
      ],
      subtotal: quotedPrice,
      discount: 0.00,
      total: quotedPrice,
      status: "Placed",
      logisticsStatus: "Pending Dispatch",
      driverAssigned: "Unassigned",
      deliveryDate: req.deliveryDate,
      deliveryTimeSlot: req.deliveryTime === "morning" ? "Morning (9:00 AM - 12:00 PM)" : (req.deliveryTime === "afternoon" ? "Afternoon (12:00 PM - 4:00 PM)" : "Evening (4:00 PM - 8:00 PM)"),
      createdAt: new Date().toISOString()
    };

    orders.unshift(newOrder);
    localStorage.setItem("premiumbakers_orders", JSON.stringify(orders));

    // Update customers table
    updateCustomerProfileInLocalStorage("Custom Cake Client", "custom.cake@example.com", "+1 (555) CUSTOM-CAKE", quotedPrice);

    populateCustomRequestsTable();
    populateOverviewAnalytics();
  }
}

function rejectCustomRequest(id) {
  let requests = JSON.parse(localStorage.getItem("premiumbakers_custom_requests") || "[]");
  const req = requests.find(r => r.id === id);
  if (req) {
    req.status = "Rejected";
    localStorage.setItem("premiumbakers_custom_requests", JSON.stringify(requests));
    populateCustomRequestsTable();
    populateOverviewAnalytics();
  }
}

// 7. Customer Table Populating
function populateCustomersTable() {
  const tbody = document.querySelector("#adminCustomersTable tbody");
  if (!tbody) return;

  const customers = JSON.parse(localStorage.getItem("premiumbakers_customers") || "[]");

  if (customers.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: #888;">No customer profiles recorded.</td></tr>`;
    return;
  }

  tbody.innerHTML = customers.map(cust => {
    let vipClass = "placed";
    if (cust.loyaltyStatus === "Platinum") vipClass = "delivered";
    else if (cust.loyaltyStatus === "Gold") vipClass = "decoration";
    else if (cust.loyaltyStatus === "Silver") vipClass = "baking";

    let perk = "Free sprinkles decoration";
    if (cust.loyaltyStatus === "Platinum") perk = "15% off always + Free priority shipping";
    else if (cust.loyaltyStatus === "Gold") perk = "10% off always + Free delivery";
    else if (cust.loyaltyStatus === "Silver") perk = "5% off first weekend orders";

    return `
      <tr>
        <td><strong>👤 ${cust.name}</strong></td>
        <td>${cust.phone}</td>
        <td>${cust.email}</td>
        <td><strong>₹${cust.totalSpent.toFixed(2)}</strong></td>
        <td>${cust.ordersCount}</td>
        <td><span class="status-badge ${vipClass}">${cust.loyaltyStatus} Member</span></td>
        <td style="font-size: 0.85rem; color: #444; font-style: italic;">🎁 ${perk}</td>
      </tr>
    `;
  }).join("");
}

// 8. Deliveries & Driver Logistics table
function populateDeliveriesTable() {
  const tbody = document.querySelector("#adminDeliveriesTable tbody");
  if (!tbody) return;

  const orders = JSON.parse(localStorage.getItem("premiumbakers_orders") || "[]");

  if (orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: #888;">No scheduled deliveries found.</td></tr>`;
    return;
  }

  tbody.innerHTML = orders.map(order => `
    <tr>
      <td><strong>#${order.id}</strong></td>
      <td><strong>${order.customerName}</strong></td>
      <td style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${order.customerAddress}">
        ${order.customerAddress}
      </td>
      <td>
        <div style="font-weight: 600;">${order.deliveryDate}</div>
        <div style="font-size: 0.8rem; color: #666;">${order.deliveryTimeSlot}</div>
      </td>
      <td>
        <select class="glass-select" onchange="changeDeliveryDriver('${order.id}', this.value)" style="padding: 0.2rem 0.5rem; font-size: 0.85rem; border-radius: 8px;">
          <option value="Unassigned" ${order.driverAssigned === 'Unassigned' ? 'selected' : ''}>Assigning...</option>
          <option value="Alex" ${order.driverAssigned === 'Alex' ? 'selected' : ''}>Alex (Main Driver)</option>
          <option value="Sarah" ${order.driverAssigned === 'Sarah' ? 'selected' : ''}>Sarah (East District)</option>
          <option value="Michael" ${order.driverAssigned === 'Michael' ? 'selected' : ''}>Michael (Weekend Express)</option>
        </select>
      </td>
      <td>
        <select class="glass-select status-select" onchange="changeLogisticsStage('${order.id}', this.value)" style="padding: 0.2rem 0.5rem; font-size: 0.85rem; border-radius: 8px;">
          <option value="Pending Dispatch" ${order.logisticsStatus === 'Pending Dispatch' ? 'selected' : ''}>Pending Dispatch</option>
          <option value="Out for Delivery" ${order.logisticsStatus === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
          <option value="Delivered" ${order.logisticsStatus === 'Delivered' ? 'selected' : ''}>Delivered</option>
        </select>
      </td>
      <td>
        <button class="btn btn-secondary btn-sm" onclick="viewOrderInvoice('${order.id}')" style="padding: 0.25rem 0.6rem; font-size: 0.8rem;">View Receipt</button>
      </td>
    </tr>
  `).join("");
}

function changeDeliveryDriver(id, newDriver) {
  let orders = JSON.parse(localStorage.getItem("premiumbakers_orders") || "[]");
  const order = orders.find(o => o.id === id);
  if (order) {
    order.driverAssigned = newDriver;
    if (newDriver !== "Unassigned" && order.logisticsStatus === "Pending Dispatch") {
      order.logisticsStatus = "Out for Delivery";
      order.status = "Decoration";
    }
    localStorage.setItem("premiumbakers_orders", JSON.stringify(orders));
    populateDeliveriesTable();
    populateOrdersTable();
  }
}

function changeLogisticsStage(id, newStage) {
  let orders = JSON.parse(localStorage.getItem("premiumbakers_orders") || "[]");
  const order = orders.find(o => o.id === id);
  if (order) {
    order.logisticsStatus = newStage;
    if (newStage === "Delivered") {
      order.status = "Delivered";
    } else if (newStage === "Out for Delivery") {
      order.status = "Ready";
    } else {
      order.status = "Placed";
    }
    localStorage.setItem("premiumbakers_orders", JSON.stringify(orders));
    populateOverviewAnalytics();
    populateDeliveriesTable();
    populateOrdersTable();
  }
}

// 9. Digital Invoice modal populating
function viewOrderInvoice(orderId) {
  const orders = JSON.parse(localStorage.getItem("premiumbakers_orders") || "[]");
  const order = orders.find(o => o.id === orderId);
  if (!order) return;

  document.getElementById("invoiceOrderId").textContent = "#" + order.id;
  
  const dateObj = new Date(order.createdAt || Date.now());
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById("invoiceDate").textContent = dateObj.toLocaleDateString("en-US", options);
  
  document.getElementById("invoiceBillName").textContent = order.customerName;
  document.getElementById("invoiceBillAddress").textContent = order.customerAddress;
  document.getElementById("invoiceBillPhone").textContent = order.customerPhone;

  const tbody = document.getElementById("invoiceItemsContainer");
  tbody.innerHTML = order.items.map(item => `
    <tr>
      <td>${item.name}</td>
      <td class="text-center">${item.quantity}</td>
      <td class="text-right">₹${item.price.toFixed(2)}</td>
      <td class="text-right"><strong>₹${(item.price * item.quantity).toFixed(2)}</strong></td>
    </tr>
  `).join("");

  const subtotal = order.subtotal || order.total;
  const tax = subtotal * 0.10;
  const total = order.total;

  document.getElementById("invoiceSubtotal").textContent = `₹${subtotal.toFixed(2)}`;
  document.getElementById("invoiceTax").textContent = `₹${tax.toFixed(2)}`;
  document.getElementById("invoiceTotal").textContent = `₹${total.toFixed(2)}`;

  const modal = document.getElementById("invoiceModalOverlay");
  modal.classList.remove("hidden");
  modal.classList.add("show");
}

