// ============================================
// CHECKOUT PAGE LOGIC
// ============================================

// ============================================
// CHECKOUT STATE
// ============================================

const CheckoutState = {
  selectedCity: AppState.selectedCity,
  redeemingPoints: false,
  selectedFreeItem: null,
  paymentMethod: 'cod',

  init() {
    this.selectedCity = AppState.selectedCity;
  }
};

// ============================================
// RENDERING FUNCTIONS
// ============================================

function renderCheckoutItems() {
  const summaryItems = document.getElementById('summaryItems');
  
  if (AppState.cart.length === 0) {
    summaryItems.innerHTML = '<p style="color: var(--color-text-dark);">No items in cart</p>';
    return;
  }

  summaryItems.innerHTML = AppState.cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    const itemTotal = item.price * item.quantity;
    return `
      <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-md);">
        <span>${product.name} x${item.quantity}</span>
        <span style="font-weight: var(--font-weight-semibold);"><span class="dirham-symbol"></span> ${itemTotal}</span>
      </div>
    `;
  }).join('');
}

function calculateCartTotals() {
  // Calculate subtotal
  const subtotal = AppState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Get delivery fee based on selected city
  const deliveryFee = getDeliveryFee(CheckoutState.selectedCity);

  // Calculate loyalty discount
  let loyaltyDiscount = 0;
  let freeItemPrice = 0;

  if (CheckoutState.redeemingPoints && CheckoutState.selectedFreeItem) {
    freeItemPrice = PRODUCT_PRICES[CheckoutState.selectedCity][CheckoutState.selectedFreeItem] || 0;
    loyaltyDiscount = freeItemPrice;
  }

  // Calculate taxable amount (subtotal - loyalty discount + delivery fee)
  const taxableAmount = (subtotal - loyaltyDiscount + deliveryFee);
  const tax = Math.round(taxableAmount * 0.05 * 100) / 100; // 5% VAT

  // Final total
  const total = subtotal - loyaltyDiscount + deliveryFee + tax;

  return {
    subtotal,
    loyaltyDiscount,
    freeItemPrice,
    deliveryFee,
    tax,
    total
  };
}

function updateCheckoutSummary() {
  // Render items
  renderCheckoutItems();

  // Calculate and display totals
  const totals = calculateCartTotals();

  // Subtotal
  const subtotalEl = document.getElementById('subtotal');
  if (subtotalEl) {
    subtotalEl.innerHTML = `<span class="dirham-symbol"></span> ${totals.subtotal}`;
  }

  // Loyalty discount section
  const loyaltyDiscountSection = document.getElementById('loyaltyDiscountSection');
  if (CheckoutState.redeemingPoints && totals.loyaltyDiscount > 0) {
    loyaltyDiscountSection.style.display = 'block';
    document.getElementById('loyaltyDiscountAmount').innerHTML = `-<span class="dirham-symbol"></span> ${totals.loyaltyDiscount}`;
  } else {
    loyaltyDiscountSection.style.display = 'none';
  }

  // Delivery fee
  const deliveryFeeEl = document.getElementById('deliveryFee');
  const deliveryFeeNote = document.getElementById('deliveryFeeNote');
  if (deliveryFeeEl) {
    deliveryFeeEl.innerHTML = `<span class="dirham-symbol"></span> ${totals.deliveryFee}`;
  }
  if (deliveryFeeNote) {
    deliveryFeeNote.textContent = `Delivery to ${getCityName(CheckoutState.selectedCity)}`;
  }

  // Tax
  const taxEl = document.getElementById('tax');
  if (taxEl) {
    taxEl.innerHTML = `<span class="dirham-symbol"></span> ${totals.tax.toFixed(2)}`;
  }

  // Total
  const totalEl = document.getElementById('total');
  if (totalEl) {
    totalEl.innerHTML = `<span class="dirham-symbol"></span> ${totals.total.toFixed(2)}`;
  }
}

function populateFreeItemSelect() {
  const freeItemSelect = document.getElementById('freeItem');
  if (freeItemSelect) {
    freeItemSelect.innerHTML = '<option value="">Choose a dessert</option>' + 
      PRODUCTS.map(product => `
        <option value="${product.id}">
          ${product.name} (Dhs ${PRODUCT_PRICES[CheckoutState.selectedCity][product.id]})
        </option>
      `).join('');
  }
}

function updatePointsStatus() {
  const pointsStatus = document.getElementById('pointsStatus');
  const redeemCheckbox = document.getElementById('redeemPoints');
  const freeItemSelection = document.getElementById('freeItemSelection');

  if (AppState.loyaltyPoints >= 100) {
    const redeemableSets = Math.floor(AppState.loyaltyPoints / 100);
    pointsStatus.textContent = `You have ${AppState.loyaltyPoints} points (${redeemableSets} free dessert${redeemableSets !== 1 ? 's' : ''} available)`;
    redeemCheckbox.disabled = false;
  } else {
    pointsStatus.textContent = `You have ${AppState.loyaltyPoints} points (${100 - AppState.loyaltyPoints} more to redeem)`;
    redeemCheckbox.disabled = true;
    redeemCheckbox.checked = false;
    CheckoutState.redeemingPoints = false;
    freeItemSelection.style.display = 'none';
  }
}

// ============================================
// EVENT HANDLERS
// ============================================

function handleCityChange(cityCode) {
  CheckoutState.selectedCity = cityCode;
  
  // Update city select
  const citySelect = document.getElementById('city');
  if (citySelect) {
    citySelect.value = cityCode;
  }

  // Update prices in free item select
  populateFreeItemSelect();

  // Recalculate totals
  updateCheckoutSummary();
}

function handleRedeemPointsToggle() {
  const redeemCheckbox = document.getElementById('redeemPoints');
  const freeItemSelection = document.getElementById('freeItemSelection');

  CheckoutState.redeemingPoints = redeemCheckbox.checked;

  if (CheckoutState.redeemingPoints) {
    freeItemSelection.style.display = 'block';
    populateFreeItemSelect();
  } else {
    freeItemSelection.style.display = 'none';
    CheckoutState.selectedFreeItem = null;
  }

  updateCheckoutSummary();
}

function handleFreeItemSelection() {
  const freeItemSelect = document.getElementById('freeItem');
  CheckoutState.selectedFreeItem = parseInt(freeItemSelect.value) || null;
  updateCheckoutSummary();
}

function handleCitySelectChange() {
  const citySelect = document.getElementById('city');
  if (citySelect.value) {
    handleCityChange(citySelect.value);
  }
}

function handlePaymentMethodChange() {
  const cardPayment = document.getElementById('cardPayment');
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

  CheckoutState.paymentMethod = paymentMethod;

  if (paymentMethod === 'card') {
    cardPayment.style.display = 'block';
  } else {
    cardPayment.style.display = 'none';
  }
}

// ============================================
// ORDER PLACEMENT
// ============================================

function validateCheckoutForm() {
  const fullName = document.getElementById('fullName').value;
  const phone = document.getElementById('phone').value;
  const city = document.getElementById('city').value;
  const address = document.getElementById('address').value;

  if (!fullName || !phone || !city || !address) {
    alert('Please fill in all delivery address fields');
    return false;
  }

  if (AppState.cart.length === 0) {
    alert('Your cart is empty');
    return false;
  }

  return true;
}

function placeOrder() {
  if (!validateCheckoutForm()) {
    return;
  }

  // Get checkout form data
  const fullName = document.getElementById('fullName').value;
  const phone = document.getElementById('phone').value;
  const city = document.getElementById('city').value;
  const address = document.getElementById('address').value;
  const notes = document.getElementById('notes').value;

  // Calculate totals
  const totals = calculateCartTotals();

  // Create order object
  const order = {
    id: Math.random().toString(36).substr(2, 9).toUpperCase(),
    timestamp: new Date().toISOString(),
    customer: {
      name: fullName,
      phone,
      email: AppState.user.email || 'guest@example.com'
    },
    delivery: {
      city: city,
      address: address
    },
    items: AppState.cart.map(item => ({
      productId: item.productId,
      productName: getProductName(item.productId),
      quantity: item.quantity,
      price: item.price,
      subtotal: item.price * item.quantity
    })),
    loyaltyRedemption: CheckoutState.redeemingPoints ? {
      pointsUsed: 100,
      freeItemId: CheckoutState.selectedFreeItem,
      freeItemName: getProductName(CheckoutState.selectedFreeItem),
      freeItemValue: totals.freeItemPrice
    } : null,
    pricing: {
      subtotal: totals.subtotal,
      loyaltyDiscount: totals.loyaltyDiscount,
      deliveryFee: totals.deliveryFee,
      tax: totals.tax,
      total: totals.total
    },
    payment: {
      method: CheckoutState.paymentMethod,
      status: 'pending'
    },
    specialNotes: notes,
    status: 'confirmed'
  };

  // Save order to localStorage
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));

  // Award loyalty points
  const pointsEarned = awardLoyaltyPoints(totals.subtotal);

  // Deduct redeemed points if applicable
  if (CheckoutState.redeemingPoints) {
    AppState.loyaltyPoints -= 100;
  }

  // Clear cart
  AppState.cart = [];
  AppState.save();

  // Show confirmation modal with order details
  showOrderConfirmation(order, pointsEarned);
}

function showOrderConfirmation(order, pointsEarned) {
  const confirmationModal = document.getElementById('confirmationModal');
  const confirmationDetails = document.getElementById('confirmationDetails');
  const earnedPointsEl = document.getElementById('earnedPoints');

  // Update earned points
  if (earnedPointsEl) {
    earnedPointsEl.textContent = pointsEarned;
  }

  // Build confirmation details HTML
  let detailsHTML = `
    <div style="margin-bottom: var(--spacing-md);">
      <strong>Order #${order.id}</strong>
      <p style="font-size: var(--font-size-sm); color: var(--color-text-dark);">${new Date(order.timestamp).toLocaleString()}</p>
    </div>

    <div style="margin-bottom: var(--spacing-md);">
      <strong>Delivery To:</strong>
      <p style="font-size: var(--font-size-sm); color: var(--color-text-dark);">
        ${order.customer.name}<br>
        ${order.delivery.address}<br>
        ${order.delivery.city}
      </p>
    </div>

    <div style="margin-bottom: var(--spacing-md);">
      <strong>Items:</strong>
      <ul style="font-size: var(--font-size-sm); color: var(--color-text-dark); list-style: none; padding: 0;">
        ${order.items.map(item => `
          <li>${item.productName} x${item.quantity} - <span class="dirham-symbol"></span> ${item.subtotal}</li>
        `).join('')}
      </ul>
    </div>

    <div style="border-top: 1px solid var(--color-border-light); padding-top: var(--spacing-md);">
      <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-sm);">
        <span>Subtotal:</span>
        <span><span class="dirham-symbol"></span> ${order.pricing.subtotal}</span>
      </div>
      ${order.loyaltyRedemption ? `
        <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-sm); color: var(--color-success);">
          <span>Loyalty Discount:</span>
          <span>-<span class="dirham-symbol"></span> ${order.pricing.loyaltyDiscount}</span>
        </div>
      ` : ''}
      <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-sm);">
        <span>Delivery Fee:</span>
        <span><span class="dirham-symbol"></span> ${order.pricing.deliveryFee}</span>
      </div>
      <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-sm);">
        <span>Tax (5%):</span>
        <span><span class="dirham-symbol"></span> ${order.pricing.tax.toFixed(2)}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-weight: var(--font-weight-bold); font-size: var(--font-size-lg); color: var(--color-accent-gold);">
        <span>Total:</span>
        <span><span class="dirham-symbol"></span> ${order.pricing.total.toFixed(2)}</span>
      </div>
    </div>
  `;

  if (confirmationDetails) {
    confirmationDetails.innerHTML = detailsHTML;
  }

  // Show modal
  if (confirmationModal) {
    confirmationModal.classList.add('active');
  }
}

// ============================================
// PAGE INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  CheckoutState.init();

  // Back button
  const backBtn = document.getElementById('backBtn');
  if (backBtn) {
    backBtn.addEventListener('click', () => window.location.href = 'index.html');
  }

  // City selector tabs
  document.querySelectorAll('.city-tab').forEach(btn => {
    btn.addEventListener('click', function() {
      handleCityChange(this.dataset.city);
      document.querySelectorAll('.city-tab').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // City select dropdown
  const citySelect = document.getElementById('city');
  if (citySelect) {
    citySelect.addEventListener('change', handleCitySelectChange);
    citySelect.value = CheckoutState.selectedCity;
  }

  // Loyalty redemption
  const redeemCheckbox = document.getElementById('redeemPoints');
  if (redeemCheckbox) {
    redeemCheckbox.addEventListener('change', handleRedeemPointsToggle);
  }

  const freeItemSelect = document.getElementById('freeItem');
  if (freeItemSelect) {
    freeItemSelect.addEventListener('change', handleFreeItemSelection);
  }

  // Payment method
  document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
    radio.addEventListener('change', handlePaymentMethodChange);
  });

  // Place order button
  const placeOrderBtn = document.getElementById('placeOrderBtn');
  if (placeOrderBtn) {
    placeOrderBtn.addEventListener('click', placeOrder);
  }

  // If cart is empty, redirect back
  if (AppState.cart.length === 0) {
    // Allow viewing checkout for demo, but show warning
    console.log('Cart is empty');
  }

  // Initialize checkout display
  updatePointsStatus();
  updateCheckoutSummary();
  populateFreeItemSelect();
});
