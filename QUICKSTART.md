# Quick Start Guide - Dessert Luxe

## Installation & Setup (5 minutes)

### Step 1: Navigate to Project
```bash
cd luxury-dessert-delivery
```

### Step 2: Start Local Server

**Option A: Using Python**
```bash
python -m http.server 8000
# Visit: http://localhost:8000
```

**Option B: Using Node.js**
```bash
npx http-server
# Visit: http://localhost:8080
```

**Option C: Using VSCode Live Server**
- Install "Live Server" extension in VSCode
- Right-click on `index.html`
- Select "Open with Live Server"

### Step 3: Access Website
- Open `http://localhost:8000` in browser
- You're ready to test!

---

## Test Account Credentials

### Customer Account
- **Email**: customer@example.com
- **Password**: any password
- **Uncheck**: "Login as Admin"

### Admin Account
- **Email**: admin@example.com
- **Password**: any password
- **Check**: "Login as Admin"

---

## Testing Checklist

### 🛍️ Customer Features

**Homepage & Products**
- [ ] Products display correctly
- [ ] City tabs (Dubai, Sharjah, Ajman) switch city
- [ ] Prices update when city changes
- [ ] Loyalty program info visible on homepage
- [ ] "Shop Now" button scrolls to products

**Shopping Cart**
- [ ] Click "Add" on any product
- [ ] Item appears in cart sidebar
- [ ] Cart badge shows item count
- [ ] Can remove items from cart
- [ ] Cart persists if you refresh page

**Checkout Process**
- [ ] Go to checkout
- [ ] Select Dubai → Delivery Fee = AED 20
- [ ] Select Sharjah → Delivery Fee = AED 25
- [ ] Select Ajman → Delivery Fee = AED 30
- [ ] ✅ **IMPORTANT**: Delivery fee ONLY shows at checkout page
- [ ] Can enter delivery address
- [ ] Order summary displays correctly

**Loyalty Program**
- [ ] Complete an order
- [ ] See "Congratulations! You've earned X points"
- [ ] Points appear in dashboard
- [ ] With 100+ points, can redeem for free dessert
- [ ] Free dessert reduces order subtotal
- [ ] Delivery fee still applies after redemption

**User Dashboard**
- [ ] Login → Click profile → Dashboard
- [ ] See order history
- [ ] View loyalty points and tier
- [ ] See points ledger
- [ ] Update account profile

### 👨‍💼 Admin Features

**Admin Login**
- [ ] Login with any email
- [ ] **Check "Login as Admin"** checkbox
- [ ] Submit → See admin tabs in dashboard

**Pricing Manager**
- [ ] Navigate to "Pricing Manager" tab
- [ ] See all 5 products in table
- [ ] Can edit prices for each city
- [ ] Click Save
- [ ] Verify new prices show in customer checkout

**Products Tab**
- [ ] See list of all 5 desserts
- [ ] Each shows name, description, category
- [ ] Edit/Delete buttons visible

**Analytics Tab**
- [ ] See total orders count
- [ ] See total revenue
- [ ] See active customers
- [ ] See revenue breakdown by city with bar charts

### 📱 Responsive Design

**Desktop (1920px)**
- [ ] Layout looks professional and spacious

**Tablet (768px)**
- [ ] Two-column grid becomes single column
- [ ] Navigation adapts

**Mobile (375px)**
- [ ] Single column layout
- [ ] Cart slides in from right
- [ ] All buttons touch-friendly

### 🎨 Visual/Design

- [ ] Colors look luxurious (cream, gold accents)
- [ ] Typography is elegant (Playfair Display for headers)
- [ ] Spacing is consistent
- [ ] Hover effects work smoothly
- [ ] Animations are subtle and smooth
- [ ] 16K optimization (test at 150-200% zoom)

---

## Data Storage

### Where Data is Stored
- **User Login**: localStorage → `user`
- **Shopping Cart**: localStorage → `cart`
- **Loyalty Points**: localStorage → `loyaltyPoints`
- **Orders**: localStorage → `orders`
- **City Selection**: localStorage → `city`
- **Product Prices**: localStorage → `productPrices`

### Clear Data (Reset for Testing)
```javascript
// Paste in browser console (F12):
localStorage.clear();
location.reload();
```

---

## Troubleshooting

**Q: Page shows "Cannot POST" error**
- A: You need to serve files with a local server, not open index.html directly

**Q: Images not loading**
- A: Images use SVG placeholder fallback. Real images go in `assets/images/`

**Q: Prices not updating**
- A: Check that city is selected (should show "active" state on city button)

**Q: Admin features not showing**
- A: Make sure to check "Login as Admin" checkbox during login

**Q: Cart data lost after refresh**
- A: This is expected if localStorage is cleared

**Q: Delivery fee not showing**
- A: Delivery fee ONLY appears on checkout page, not homepage

---

## File Locations

| File | Purpose |
|------|---------|
| `index.html` | Homepage with products & loyalty showcase |
| `dashboard.html` | Customer dashboard + Admin controls |
| `checkout.html` | Checkout page with delivery fees |
| `assets/css/main.css` | All styling (1000+ lines) |
| `assets/js/app.js` | Core logic, auth, cart, state |
| `assets/js/checkout.js` | Checkout flow, order processing |
| `assets/js/dashboard.js` | Dashboard sections, admin features |

---

## Key Features Summary

✅ **5 Luxury Desserts**
- Rice Pudding, Tiramisu, Kunafa (3 variants)

✅ **3 Cities with Different Delivery Fees**
- Dubai: AED 20
- Sharjah: AED 25
- Ajman: AED 30

✅ **Admin Pricing Manager**
- Edit prices per city
- Real-time updates on checkout

✅ **Loyalty Program**
- 10 points per order
- 100 points = 1 free dessert
- No expiration

✅ **Modern Design**
- Light colors, gold accents
- Responsive all device sizes
- 16K optimization

✅ **Complete Checkout**
- Delivery address form
- Payment methods
- Order summary with tax
- Delivery fee breakdown

---

## Next Steps (Production)

1. **Replace Placeholder Images**
   - High-res product photos (4K+)
   - Use WebP format for 16K displays

2. **Connect Real Database**
   - Use PostgreSQL/MySQL
   - Implement backend API
   - Deploy to production server

3. **Integrate Payment Gateway**
   - Stripe, PayPal, or local UAE payment

4. **Add Email Notifications**
   - Order confirmation emails
   - Loyalty points earned notifications

5. **Implement Real Authentication**
   - JWT or session-based auth
   - Secure password hashing
   - Two-factor authentication

6. **Deploy**
   - Frontend to CDN (Netlify, Vercel)
   - Backend to server (AWS, Azure, DigitalOcean)
   - Setup SSL/HTTPS

---

## Support

For questions or issues, refer to the main README.md file or check the code comments in JavaScript files.

Happy testing! 🍰
