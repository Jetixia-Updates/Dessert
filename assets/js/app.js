// ============================================
// LUXURY DESSERT DELIVERY - CORE APP LOGIC
// ============================================

// ============================================
// DATA STRUCTURE & INITIALIZATION
// ============================================

// Products Database
const PRODUCTS = [
  {
    id: 1,
    name: 'Rice Pudding',
    description: 'Creamy and aromatic rice pudding with cardamom and rose water',
    category: 'Classic',
    image: 'assets/images/rice-pudding.jpg'
  },
  {
    id: 2,
    name: 'Tiramisu',
    description: 'Italian classic with layers of mascarpone and espresso-soaked ladyfingers',
    category: 'Italian',
    image: 'assets/images/tiramisu.jpg'
  },
  {
    id: 3,
    name: 'Kunafa with Mango',
    description: 'Crispy kunafa layers with fresh mango filling and pistachio dust',
    category: 'Middle Eastern',
    image: 'assets/images/kunafa-mango.jpg'
  },
  {
    id: 4,
    name: 'Kunafa with Cheese',
    description: 'Traditional kunafa with creamy cheese filling and sugar syrup',
    category: 'Middle Eastern',
    image: 'assets/images/kunafa-cheese.jpg'
  },
  {
    id: 5,
    name: 'Kunafa with Nuts',
    description: 'Delicate kunafa with mixed pistachios, almonds, and walnuts',
    category: 'Middle Eastern',
    image: 'assets/images/kunafa-nuts.jpg'
  }
];

// Cities and Pricing
const CITIES = {
  dubai: {
    name: 'Dubai',
    deliveryFee: 20,
    currency: 'AED'
  },
  sharjah: {
    name: 'Sharjah',
    deliveryFee: 25,
    currency: 'AED'
  },
  ajman: {
    name: 'Ajman',
    deliveryFee: 30,
    currency: 'AED'
  }
};

// Default Pricing (will be populated from database)
const PRODUCT_PRICES = {
  dubai: { 1: 35, 2: 40, 3: 38, 4: 32, 5: 45 },
  sharjah: { 1: 35, 2: 40, 3: 38, 4: 32, 5: 45 },
  ajman: { 1: 35, 2: 40, 3: 38, 4: 32, 5: 45 }
};

// ============================================
// APP STATE MANAGEMENT
// ============================================

const AppState = {
  // Current user session
  user: {
    id: null,
    email: null,
    name: null,
    role: 'customer', // 'customer' or 'admin'
    isLoggedIn: false
  },

  // Shopping state
  selectedCity: 'dubai',
  cart: [],
  loyaltyPoints: 0,

  // Initialize app state from localStorage
  init() {
    const savedUser = localStorage.getItem('user');
    const savedCart = localStorage.getItem('cart');
    const savedCity = localStorage.getItem('city');
    const savedPoints = localStorage.getItem('loyaltyPoints');

    if (savedUser) {
      this.user = JSON.parse(savedUser);
    }
    if (savedCart) {
      this.cart = JSON.parse(savedCart);
    }
    if (savedCity) {
      this.selectedCity = savedCity;
    }
    if (savedPoints) {
      this.loyaltyPoints = parseInt(savedPoints);
    }
  },

  // Save state to localStorage
  save() {
    localStorage.setItem('user', JSON.stringify(this.user));
    localStorage.setItem('cart', JSON.stringify(this.cart));
    localStorage.setItem('city', this.selectedCity);
    localStorage.setItem('loyaltyPoints', this.loyaltyPoints.toString());
  },

  // Add item to cart
  addToCart(productId, quantity = 1) {
    const existingItem = this.cart.find(item => item.productId === productId);
    const price = PRODUCT_PRICES[this.selectedCity][productId];

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push({
        productId,
        quantity,
        price
      });
    }
    this.save();
    this.updateUI();
  },

  // Remove item from cart
  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.productId !== productId);
    this.save();
    this.updateUI();
  },

  // Increase item quantity
  increaseQuantity(productId) {
    const item = this.cart.find(item => item.productId === productId);
    if (item) {
      item.quantity += 1;
      this.save();
      this.updateUI();
    }
  },

  // Decrease item quantity
  decreaseQuantity(productId) {
    const item = this.cart.find(item => item.productId === productId);
    if (item) {
      if (item.quantity > 1) {
        item.quantity -= 1;
        this.save();
        this.updateUI();
      } else {
        // Remove item if quantity would be 0
        this.removeFromCart(productId);
      }
    }
  },

  // Update cart UI everywhere
  updateUI() {
    updateCartDisplay();
    updateLoyaltyDisplay();
  }
};

// ============================================
// AUTHENTICATION & USER MANAGEMENT
// ============================================

// Admin credentials
const ADMIN_CREDENTIALS = {
  username: 'MMobarez',
  password: '@dm!n12345'
};

function handleLogin(usernameOrEmail, password) {
  // Check if admin login
  if (usernameOrEmail === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
    AppState.user = {
      id: 'admin-001',
      email: 'admin@dessertluxe.com',
      name: 'Admin',
      role: 'admin',
      isLoggedIn: true
    };
    AppState.save();
    
    document.querySelectorAll('.admin-only').forEach(el => {
      el.classList.remove('hidden');
    });
    
    updateUserDisplay();
    closeLoginModal();
    return;
  }

  // Check registered users from localStorage
  const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
  const user = registeredUsers.find(u => 
    (u.email === usernameOrEmail || u.username === usernameOrEmail) && u.password === password
  );

  if (user) {
    AppState.user = {
      id: user.id,
      email: user.email,
      name: `${user.firstName} ${user.lastName}`,
      role: 'customer',
      isLoggedIn: true
    };
    AppState.save();
    updateUserDisplay();
    closeLoginModal();
  } else {
    alert('Invalid username/email or password. Please try again or sign up.');
  }
}

function handleLogout() {
  AppState.user = {
    id: null,
    email: null,
    name: null,
    role: 'customer',
    isLoggedIn: false
  };
  AppState.cart = [];
  AppState.loyaltyPoints = 0;
  AppState.save();

  document.querySelectorAll('.admin-only').forEach(el => {
    el.classList.add('hidden');
  });

  updateUserDisplay();
  window.location.href = 'index.html';
}

function updateUserDisplay() {
  const userNameEl = document.getElementById('userName');
  const userRoleEl = document.getElementById('userRole');

  if (AppState.user.isLoggedIn) {
    userNameEl.textContent = AppState.user.name;
    userRoleEl.textContent = AppState.user.role.toUpperCase();
  } else {
    userNameEl.textContent = 'Guest';
    userRoleEl.textContent = 'Customer';
  }
}

// ============================================
// CITY SELECTION & PRICING
// ============================================

function selectCity(cityName) {
  AppState.selectedCity = cityName;
  AppState.save();

  // Update button states
  document.querySelectorAll('.city-tab').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.city === cityName) {
      btn.classList.add('active');
    }
  });

  // Update prices in UI
  updateProductPrices();
  updateCartDisplay();
}

function updateProductPrices() {
  document.querySelectorAll('.product-card').forEach(card => {
    const productId = parseInt(card.dataset.productId);
    const priceEl = card.querySelector('.product-price');
    const price = PRODUCT_PRICES[AppState.selectedCity][productId];
    if (price && priceEl) {
      priceEl.innerHTML = `<span class="dirham-symbol"></span> ${price}`;
    }
  });
}

// ============================================
// PRODUCT DISPLAY
// ============================================

function renderProducts() {
  const productGrid = document.getElementById('productGrid');
  if (!productGrid) return;

  productGrid.innerHTML = PRODUCTS.map(product => `
    <div class="product-card" data-product-id="${product.id}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" 
             onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%23E8D4C0%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22 fill=%22%23999%22%3E${product.name}%3C/text%3E%3C/svg%3E'">
      </div>
      <div class="product-info">
        <div class="product-name">${product.name}</div>
        <div class="product-description">${product.description}</div>
        <div class="product-footer">
          <div class="product-price"><span class="dirham-symbol"></span> ${PRODUCT_PRICES[AppState.selectedCity][product.id]}</div>
          <button class="add-to-cart-btn" onclick="AppState.addToCart(${product.id})">Add</button>
        </div>
      </div>
    </div>
  `).join('');

  // Add event listeners for product details
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', function(e) {
      if (!e.target.closest('.add-to-cart-btn')) {
        // Show product details modal in future
      }
    });
  });
}

// ============================================
// CART MANAGEMENT
// ============================================

function updateCartDisplay() {
  const cartIcon = document.getElementById('cartIcon');
  const cartBadge = document.getElementById('cartBadge');
  const cartItemsEl = document.getElementById('cartItems');
  const cartSubtotal = document.getElementById('cartSubtotal');

  // Update badge
  const itemCount = AppState.cart.reduce((sum, item) => sum + item.quantity, 0);
  if (itemCount > 0) {
    cartBadge.style.display = 'flex';
    cartBadge.textContent = itemCount;
  } else {
    cartBadge.style.display = 'none';
  }

  // Update cart items
  if (cartItemsEl) {
    if (AppState.cart.length === 0) {
      cartItemsEl.innerHTML = '<p style="padding: var(--spacing-lg); color: var(--color-text-dark);">Your cart is empty</p>';
    } else {
      cartItemsEl.innerHTML = AppState.cart.map(item => {
        const product = PRODUCTS.find(p => p.id === item.productId);
        const total = item.price * item.quantity;
        return `
          <div class="cart-item">
            <div class="cart-item-info">
              <div class="cart-item-name">${product.name}</div>
              <div class="cart-item-quantity-controls">
                <button class="qty-btn qty-decrease" onclick="event.stopPropagation(); AppState.decreaseQuantity(${item.productId})" title="Decrease quantity">−</button>
                <span class="qty-value">${item.quantity}</span>
                <button class="qty-btn qty-increase" onclick="event.stopPropagation(); AppState.increaseQuantity(${item.productId})" title="Increase quantity">+</button>
              </div>
              <div class="cart-item-price"><span class="dirham-symbol"></span> ${total}</div>
            </div>
            <button class="cart-item-delete" onclick="event.stopPropagation(); AppState.removeFromCart(${item.productId})" title="Remove item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                <line x1="10" y1="11" x2="10" y2="17"></line>
                <line x1="14" y1="11" x2="14" y2="17"></line>
              </svg>
            </button>
          </div>
        `;
      }).join('');
    }
  }

  // Update subtotal
  const subtotal = AppState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  if (cartSubtotal) {
    cartSubtotal.innerHTML = `<span class="dirham-symbol"></span> ${subtotal}`;
  }
}

function toggleCart() {
  const cartSidebar = document.getElementById('cartSidebar');
  if (cartSidebar) {
    cartSidebar.classList.toggle('open');
  }
}

// ============================================
// LOYALTY PROGRAM
// ============================================

function updateLoyaltyDisplay() {
  const pointsAmount = document.getElementById('userPoints');
  const tierName = document.getElementById('userTier');
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');

  if (pointsAmount) {
    pointsAmount.textContent = AppState.loyaltyPoints;
  }

  // Calculate tier based on total points history
  const tier = AppState.loyaltyPoints >= 500 ? 'VIP' : 
               AppState.loyaltyPoints >= 250 ? 'Gold' : 
               AppState.loyaltyPoints >= 100 ? 'Silver' : 'Member';

  if (tierName) {
    tierName.textContent = tier;
  }

  // Update progress to next redemption
  const pointsUntilRedemption = 100 - (AppState.loyaltyPoints % 100);
  const progressPercent = ((100 - pointsUntilRedemption) / 100) * 100;

  if (progressFill) {
    progressFill.style.width = `${progressPercent}%`;
  }

  if (progressText) {
    progressText.textContent = `${AppState.loyaltyPoints} / ${Math.ceil(AppState.loyaltyPoints / 100) * 100} points to free dessert`;
  }
}

function awardLoyaltyPoints(orderTotal) {
  // Award 10 points per AED spent (simplified - 1 point per AED)
  const pointsEarned = Math.floor(orderTotal);
  AppState.loyaltyPoints += pointsEarned;
  AppState.save();
  updateLoyaltyDisplay();
  return pointsEarned;
}

// ============================================
// MODAL MANAGEMENT
// ============================================

function openLoginModal() {
  const loginModal = document.getElementById('loginModal');
  if (loginModal) {
    loginModal.classList.add('active');
  }
}

function closeLoginModal() {
  const loginModal = document.getElementById('loginModal');
  if (loginModal) {
    loginModal.classList.remove('active');
  }
}

// ============================================
// EVENT LISTENERS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // Initialize app state
  AppState.init();
  updateUserDisplay();
  
  // City selector
  document.querySelectorAll('.city-tab').forEach(btn => {
    btn.addEventListener('click', function() {
      selectCity(this.dataset.city);
    });
  });

  // Set initial city
  const savedCity = localStorage.getItem('city') || 'dubai';
  document.querySelector(`.city-tab[data-city="${savedCity}"]`)?.classList.add('active');
  AppState.selectedCity = savedCity;

  // Cart and profile icons
  const cartIcon = document.getElementById('cartIcon');
  const profileIcon = document.getElementById('profileIcon');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const logoutBtn = document.getElementById('logoutBtn');

  if (cartIcon) {
    cartIcon.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleCart();
    });
  }

  if (profileIcon) {
    profileIcon.addEventListener('click', function() {
      if (AppState.user.isLoggedIn) {
        window.location.href = 'dashboard.html';
      } else {
        openLoginModal();
      }
    });
  }

  if (closeCartBtn) {
    closeCartBtn.addEventListener('click', toggleCart);
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
  }

  // Login form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const usernameInput = document.getElementById('loginUsername');
      const passwordInput = document.getElementById('loginPassword');
      
      if (usernameInput && passwordInput) {
        const usernameOrEmail = usernameInput.value.trim();
        const password = passwordInput.value;
        handleLogin(usernameOrEmail, password);
      }
    });
  }

  // Proceed to Checkout button
  const proceedToCheckoutBtn = document.getElementById('proceedToCheckoutBtn');
  if (proceedToCheckoutBtn) {
    proceedToCheckoutBtn.addEventListener('click', function() {
      if (AppState.cart.length === 0) {
        alert('Your cart is empty. Please add items before checking out.');
        return;
      }
      window.location.href = 'checkout.html';
    });
  }

  // Close modals on background click
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        this.classList.remove('active');
      }
    });
  });

  // Close modals on close button
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', function() {
      this.closest('.modal').classList.remove('active');
    });
  });

  // Shop now button
  const shopNowBtn = document.getElementById('shopNowBtn');
  if (shopNowBtn) {
    shopNowBtn.addEventListener('click', function() {
      document.getElementById('productsSection')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Render products if on homepage
  if (document.getElementById('productGrid')) {
    renderProducts();
    updateProductPrices();
    updateCartDisplay();
  }

  // Close cart when clicking outside
  document.addEventListener('click', function(e) {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar && !cartSidebar.contains(e.target) && !cartIcon.contains(e.target)) {
      cartSidebar.classList.remove('open');
    }
  });

  // Show admin controls if logged in as admin
  if (AppState.user.isLoggedIn && AppState.user.role === 'admin') {
    document.querySelectorAll('.admin-only').forEach(el => {
      el.classList.remove('hidden');
    });
  }

  // Initialize loyalty display
  updateLoyaltyDisplay();
  updateCartDisplay();
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

function getProductName(productId) {
  return PRODUCTS.find(p => p.id === productId)?.name || 'Unknown Product';
}

function getCityName(cityCode) {
  return CITIES[cityCode]?.name || 'Unknown City';
}

function getDeliveryFee(cityCode) {
  return CITIES[cityCode]?.deliveryFee || 0;
}

// Export for use in other scripts
window.AppState = AppState;
window.PRODUCTS = PRODUCTS;
window.CITIES = CITIES;
window.PRODUCT_PRICES = PRODUCT_PRICES;
