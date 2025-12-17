// ============================================
// DASHBOARD PAGE LOGIC
// ============================================

// ============================================
// DASHBOARD STATE
// ============================================

const DashboardState = {
  currentSection: 'orders',
  products: PRODUCTS,
  productPrices: PRODUCT_PRICES,

  init() {
    // Load products and prices from app state
    this.products = PRODUCTS;
    this.productPrices = PRODUCT_PRICES;
  }
};

// ============================================
// SECTION NAVIGATION
// ============================================

function switchSection(sectionName) {
  // Hide all sections
  document.querySelectorAll('.dashboard-section').forEach(section => {
    section.classList.remove('active');
  });

  // Remove active from all nav items
  document.querySelectorAll('.dashboard-nav-item').forEach(item => {
    item.classList.remove('active');
  });

  // Show selected section
  const sectionEl = document.getElementById(sectionName + 'Section');
  if (sectionEl) {
    sectionEl.classList.add('active');
  }

  // Set active nav item
  document.querySelector(`[data-section="${sectionName}"]`)?.classList.add('active');

  DashboardState.currentSection = sectionName;
}

// ============================================
// ORDERS SECTION
// ============================================

function renderOrders() {
  const ordersList = document.getElementById('ordersList');
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');

  if (!ordersList) return;

  if (orders.length === 0) {
    ordersList.innerHTML = '<p style="color: var(--color-text-dark); margin: var(--spacing-lg) 0;">No orders yet.</p>';
    return;
  }

  ordersList.innerHTML = orders.reverse().map(order => `
    <div style="background-color: var(--color-gray-light); padding: var(--spacing-lg); border-radius: var(--radius-md); margin-bottom: var(--spacing-lg);">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-md);">
        <h4 style="margin: 0;">Order #${order.id}</h4>
        <span style="background-color: var(--color-success); color: white; padding: var(--spacing-sm) var(--spacing-md); border-radius: var(--radius-md); font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold);">${order.status.toUpperCase()}</span>
      </div>
      
      <p style="font-size: var(--font-size-sm); color: var(--color-text-dark); margin-bottom: var(--spacing-md);">
        <strong>Date:</strong> ${new Date(order.timestamp).toLocaleString()}
      </p>

      <p style="font-size: var(--font-size-sm); color: var(--color-text-dark); margin-bottom: var(--spacing-md);">
        <strong>Items:</strong> ${order.items.map(item => `${item.productName} (x${item.quantity})`).join(', ')}
      </p>

      <p style="font-size: var(--font-size-sm); color: var(--color-text-dark); margin-bottom: var(--spacing-md);">
        <strong>Delivery:</strong> ${order.delivery.address}, ${order.delivery.city}
      </p>

      <div style="border-top: 1px solid var(--color-border-light); padding-top: var(--spacing-md); display: flex; justify-content: space-between; align-items: center;">
        <span style="font-weight: var(--font-weight-semibold); color: var(--color-accent-gold); font-size: var(--font-size-lg);"><span class="dirham-symbol"></span> ${order.pricing.total.toFixed(2)}</span>
        <button class="btn btn-secondary btn-small" onclick="alert('Tracking details: Order is being prepared')">Track Order</button>
      </div>
    </div>
  `).join('');
}

// ============================================
// LOYALTY SECTION
// ============================================

function renderLoyaltyProgram() {
  const loyaltyPoints = document.getElementById('loyaltyPoints');
  const loyaltyTier = document.getElementById('loyaltyTier');
  const loyaltyProgress = document.getElementById('loyaltyProgress');
  const loyaltyProgressText = document.getElementById('loyaltyProgressText');
  const pointsLedger = document.getElementById('pointsLedger');

  // Update points and tier
  if (loyaltyPoints) {
    loyaltyPoints.textContent = AppState.loyaltyPoints;
  }

  const tier = AppState.loyaltyPoints >= 500 ? 'VIP' : 
               AppState.loyaltyPoints >= 250 ? 'Gold' : 
               AppState.loyaltyPoints >= 100 ? 'Silver' : 'Member';

  if (loyaltyTier) {
    loyaltyTier.textContent = tier;
  }

  // Update progress
  const pointsUntilRedemption = 100 - (AppState.loyaltyPoints % 100);
  const progressPercent = ((100 - pointsUntilRedemption) / 100) * 100;

  if (loyaltyProgress) {
    loyaltyProgress.style.width = `${progressPercent}%`;
  }

  if (loyaltyProgressText) {
    loyaltyProgressText.textContent = `${AppState.loyaltyPoints} / ${Math.ceil(AppState.loyaltyPoints / 100) * 100} points to free dessert`;
  }

  // Render points ledger
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  
  if (orders.length === 0) {
    pointsLedger.innerHTML = '<p style="color: var(--color-text-dark);">No transactions yet</p>';
  } else {
    let ledgerHTML = '<table style="width: 100%; border-collapse: collapse;">';
    ledgerHTML += '<tr style="background-color: var(--color-gray-light);">';
    ledgerHTML += '<th style="padding: var(--spacing-md); text-align: left;">Date</th>';
    ledgerHTML += '<th style="padding: var(--spacing-md); text-align: left;">Type</th>';
    ledgerHTML += '<th style="padding: var(--spacing-md); text-align: right;">Points</th>';
    ledgerHTML += '</tr>';

    orders.forEach(order => {
      const pointsEarned = Math.floor(order.pricing.subtotal);
      const redemptionRow = order.loyaltyRedemption ? `
        <tr style="border-bottom: 1px solid var(--color-border-light);">
          <td style="padding: var(--spacing-md);">${new Date(order.timestamp).toLocaleDateString()}</td>
          <td style="padding: var(--spacing-md); color: var(--color-error);">Redeemed (Free Item)</td>
          <td style="padding: var(--spacing-md); text-align: right; color: var(--color-error); font-weight: var(--font-weight-bold);">-100</td>
        </tr>
      ` : '';

      ledgerHTML += `
        <tr style="border-bottom: 1px solid var(--color-border-light);">
          <td style="padding: var(--spacing-md);">${new Date(order.timestamp).toLocaleDateString()}</td>
          <td style="padding: var(--spacing-md); color: var(--color-success);">Order ${order.id}</td>
          <td style="padding: var(--spacing-md); text-align: right; color: var(--color-success); font-weight: var(--font-weight-bold);">+${pointsEarned}</td>
        </tr>
        ${redemptionRow}
      `;
    });

    ledgerHTML += '</table>';
    pointsLedger.innerHTML = ledgerHTML;
  }
}

// ============================================
// ADMIN: PRICING MANAGER
// ============================================

function renderPricingTable() {
  const pricingTableBody = document.getElementById('pricingTableBody');
  if (!pricingTableBody) return;

  pricingTableBody.innerHTML = PRODUCTS.map(product => `
    <tr>
      <td>${product.name}</td>
      <td>
        <input type="number" class="price-input" value="${PRODUCT_PRICES.dubai[product.id]}" 
               data-product-id="${product.id}" data-field="base" disabled 
               style="background-color: var(--color-gray-light);">
      </td>
      <td>
        <input type="number" class="price-input" value="${PRODUCT_PRICES.dubai[product.id]}" 
               data-product-id="${product.id}" data-city="dubai" 
               onchange="updateProductPrice(${product.id}, 'dubai', this.value)">
      </td>
      <td>
        <input type="number" class="price-input" value="${PRODUCT_PRICES.sharjah[product.id]}" 
               data-product-id="${product.id}" data-city="sharjah" 
               onchange="updateProductPrice(${product.id}, 'sharjah', this.value)">
      </td>
      <td>
        <input type="number" class="price-input" value="${PRODUCT_PRICES.ajman[product.id]}" 
               data-product-id="${product.id}" data-city="ajman" 
               onchange="updateProductPrice(${product.id}, 'ajman', this.value)">
      </td>
      <td>
        <button class="save-row-btn" onclick="savePriceChanges(${product.id})">Save</button>
      </td>
    </tr>
  `).join('');
}

function updateProductPrice(productId, city, value) {
  const price = parseFloat(value) || 0;
  PRODUCT_PRICES[city][productId] = price;
  console.log(`Updated ${getProductName(productId)} price in ${getCityName(city)}: AED ${price}`);
}

function savePriceChanges(productId) {
  // In production, this would call an API to save to database
  localStorage.setItem('productPrices', JSON.stringify(PRODUCT_PRICES));
  alert(`✓ Prices updated for ${getProductName(productId)}`);
  console.log('Pricing saved to localStorage:', PRODUCT_PRICES);
}

function saveBulkPricingChanges() {
  localStorage.setItem('productPrices', JSON.stringify(PRODUCT_PRICES));
  alert('✓ All pricing changes saved');
  renderPricingTable();
}

// ============================================
// ADMIN: PRODUCTS MANAGEMENT
// ============================================

function renderProductsList() {
  const productsList = document.getElementById('productsList');
  if (!productsList) return;

  productsList.innerHTML = PRODUCTS.map(product => `
    <div style="background-color: var(--color-gray-light); padding: var(--spacing-lg); border-radius: var(--radius-md); display: flex; justify-content: space-between; align-items: center;">
      <div>
        <h4 style="margin-bottom: var(--spacing-sm);">${product.name}</h4>
        <p style="font-size: var(--font-size-sm); color: var(--color-text-dark);">${product.description}</p>
        <p style="font-size: var(--font-size-sm); color: var(--color-accent-gold); margin-top: var(--spacing-sm);">
          Category: ${product.category}
        </p>
      </div>
      <div style="display: flex; gap: var(--spacing-md);">
        <button class="btn btn-secondary btn-small" onclick="alert('Edit feature coming soon')">Edit</button>
        <button class="btn btn-secondary btn-small" style="color: var(--color-error); border-color: var(--color-error);" onclick="alert('Delete feature coming soon')">Delete</button>
      </div>
    </div>
  `).join('');
}

// ============================================
// ADMIN: ANALYTICS
// ============================================

function renderAnalytics() {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');

  if (orders.length === 0) {
    document.getElementById('totalOrders').textContent = '0';
    document.getElementById('totalRevenue').innerHTML = '<span class="dirham-symbol"></span> 0';
    document.getElementById('activeCustomers').textContent = '0';
    document.getElementById('dubaiRevenue').innerHTML = '<span class="dirham-symbol"></span> 0';
    document.getElementById('sharjahRevenue').innerHTML = '<span class="dirham-symbol"></span> 0';
    document.getElementById('ajmanRevenue').innerHTML = '<span class="dirham-symbol"></span> 0';
    return;
  }

  // Calculate metrics
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.pricing.total, 0);
  const uniqueCustomers = new Set(orders.map(order => order.customer.email)).size;

  // Revenue by city
  const revenueByCity = {
    dubai: 0,
    sharjah: 0,
    ajman: 0
  };

  orders.forEach(order => {
    revenueByCity[order.delivery.city] += order.pricing.total;
  });

  // Update UI
  document.getElementById('totalOrders').textContent = totalOrders;
  document.getElementById('totalRevenue').innerHTML = `<span class="dirham-symbol"></span> ${totalRevenue.toFixed(2)}`;
  document.getElementById('activeCustomers').textContent = uniqueCustomers;

  // City revenue
  const maxRevenue = Math.max(
    revenueByCity.dubai,
    revenueByCity.sharjah,
    revenueByCity.ajman,
    1 // Avoid division by zero
  );

  document.getElementById('dubaiRevenue').innerHTML = `<span class="dirham-symbol"></span> ${revenueByCity.dubai.toFixed(2)}`;
  document.getElementById('sharjahRevenue').innerHTML = `<span class="dirham-symbol"></span> ${revenueByCity.sharjah.toFixed(2)}`;
  document.getElementById('ajmanRevenue').innerHTML = `<span class="dirham-symbol"></span> ${revenueByCity.ajman.toFixed(2)}`;

  document.getElementById('dubaiBar').style.width = `${(revenueByCity.dubai / maxRevenue) * 100}%`;
  document.getElementById('sharjahBar').style.width = `${(revenueByCity.sharjah / maxRevenue) * 100}%`;
  document.getElementById('ajmanBar').style.width = `${(revenueByCity.ajman / maxRevenue) * 100}%`;
}

// ============================================
// PAGE INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // Check if user is logged in
  if (!AppState.user.isLoggedIn) {
    window.location.href = 'index.html';
    return;
  }

  DashboardState.init();

  // Logout button
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      handleLogout();
    });
  }

  // Navigation
  document.querySelectorAll('.dashboard-nav-item').forEach(item => {
    item.addEventListener('click', function() {
      switchSection(this.dataset.section);
    });
  });

  // City selector
  document.querySelectorAll('.city-tab').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.city-tab').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Show admin-only sections if admin
  if (AppState.user.role === 'admin') {
    document.querySelectorAll('.admin-only').forEach(el => {
      el.classList.remove('hidden');
    });
  }

  // Render initial sections
  renderOrders();
  renderLoyaltyProgram();
  renderProductsList();
  renderPricingTable();
  renderAnalytics();

  // Set initial active section
  switchSection('orders');
});

// ============================================
// ACCOUNT SECTION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    // Populate form with user data
    document.getElementById('fullName').value = AppState.user.name || '';
    document.getElementById('accountEmail').value = AppState.user.email || '';

    profileForm.addEventListener('submit', function(e) {
      e.preventDefault();
      AppState.user.name = document.getElementById('fullName').value;
      AppState.user.email = document.getElementById('accountEmail').value;
      AppState.save();
      alert('✓ Profile updated successfully');
    });
  }
});
