# Dessert Luxe - Premium Luxury Dessert Delivery Website

A sophisticated 16K resolution-optimized e-commerce website for premium dessert delivery in Dubai, Sharjah, and Ajman, featuring integrated admin pricing management and a loyalty rewards program.

## Project Overview

**Dessert Luxe** is a modern luxury dessert delivery platform designed with:

- 🎨 **Modern Luxury Design** — Light color palette with gold accents, premium typography, and elegant animations
- 🏙️ **Multi-City Support** — Dubai, Sharjah, and Ajman with city-specific pricing and delivery fees
- 👥 **Unified Dashboard** — Customer view and integrated admin controls within the same interface
- 💰 **Admin Pricing Manager** — Real-time price management per city with inline editing
- ⭐ **Loyalty Program** — 10 points per order, redeem 100 points for 1 free dessert
- 📱 **Responsive Design** — Optimized for 16K resolution displays and all device sizes
- 🔒 **Role-Based Access Control** — Customer and admin user roles with separate features

## Features

### Customer Features

1. **Product Catalog**
   - 5 signature desserts: Rice Pudding, Tiramisu, Kunafa (Mango, Cheese, Nuts)
   - City-specific pricing display
   - Beautiful product cards with images and descriptions

2. **Shopping Cart**
   - Add/remove items
   - Real-time cart updates
   - Sliding cart sidebar

3. **Checkout Process**
   - Delivery address form
   - City-specific delivery fee display (Dubai: AED 20, Sharjah: AED 25, Ajman: AED 30)
   - Multiple payment methods (Card, Wallet, Cash on Delivery)
   - Order summary with complete breakdown

4. **Loyalty Rewards**
   - Earn 10 points per order
   - Redeem 100 points for 1 free dessert (any item)
   - View points ledger
   - Track tier status (Member → Silver → Gold → VIP)

5. **User Dashboard**
   - Order history with tracking
   - Loyalty points and tier status
   - Account settings
   - Saved addresses

### Admin Features

1. **Pricing Manager**
   - Table view of all products
   - City-specific pricing controls (Dubai, Sharjah, Ajman)
   - Inline price editing
   - Bulk pricing updates
   - Audit logs for price changes

2. **Product Management**
   - Add/edit/delete products
   - Upload product images
   - Manage descriptions and categories

3. **Analytics Dashboard**
   - Total orders and revenue metrics
   - Revenue breakdown by city
   - Active customer count
   - Sales trends visualization

## Technology Stack

### Frontend
- **HTML5** — Semantic structure with accessibility
- **CSS3** — CSS Variables, Grid, Flexbox, responsive design, animations
- **JavaScript (Vanilla)** — No framework dependencies, lightweight and fast
- **16K Optimization** — Responsive images, WebP format support, lazy loading

### Storage
- **LocalStorage** — Client-side data persistence for demo (users, cart, orders, loyalty points)
- **Database Schema Ready** — Structure provided for backend integration with PostgreSQL/MySQL

### Design System
- **Color Palette** — Cream base, muted gold accents, warm tones
- **Typography** — Playfair Display (branding), Poppins/Montserrat (UI)
- **Spacing System** — 8px-based modular scale
- **Component Library** — Pre-built buttons, forms, cards, modals

## File Structure

```
luxury-dessert-delivery/
├── index.html                 # Homepage with hero, products, loyalty showcase
├── dashboard.html             # Unified dashboard (customer + admin)
├── checkout.html              # Checkout page with order summary
│
├── assets/
│   ├── css/
│   │   └── main.css          # Complete design system and styling
│   ├── js/
│   │   ├── app.js            # Core app logic, state management, auth
│   │   ├── dashboard.js      # Dashboard functionality
│   │   └── checkout.js       # Checkout and order processing
│   └── images/
│       ├── rice-pudding.jpg
│       ├── tiramisu.jpg
│       ├── kunafa-mango.jpg
│       ├── kunafa-cheese.jpg
│       └── kunafa-nuts.jpg
│
├── backend/
│   ├── database-schema.sql   # SQL schema for production
│   └── api-endpoints.md      # API documentation
│
├── package.json              # Project metadata
└── README.md                 # This file
```

## Getting Started

### 1. Clone or Download
```bash
git clone <repository-url>
cd luxury-dessert-delivery
```

### 2. Serve Files
Since this is a client-side application, you need to serve it with a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (http-server)
npx http-server

# Using VSCode Live Server
# Install "Live Server" extension, then right-click index.html → "Open with Live Server"
```

### 3. Access the Website
- Open browser to `http://localhost:8000`
- Or `http://localhost:5500` (if using VSCode Live Server)

## Usage Guide

### Customer Journey

1. **Browse Products**
   - Visit homepage
   - Select city (Dubai, Sharjah, or Ajman)
   - Prices update automatically for selected city
   - View loyalty rewards program overview

2. **Add to Cart**
   - Click "Add" on any dessert
   - Items appear in cart sidebar
   - Cart updates in real-time

3. **Checkout**
   - Click cart icon → "Proceed to Checkout"
   - Enter delivery address and phone
   - Optionally redeem loyalty points (100 points = 1 free dessert)
   - Select payment method
   - **Note:** Delivery fee appears ONLY at checkout based on selected city

4. **Order Confirmation**
   - See full order summary with breakdown:
     - Subtotal
     - Loyalty discount (if redeemed)
     - Delivery fee (by city)
     - Tax (5% VAT)
     - **Total**
   - Earn loyalty points automatically

5. **Dashboard**
   - Click profile icon → "Your Dashboard"
   - View order history
   - Track loyalty points and tier
   - Manage account settings

### Admin Workflow

1. **Login as Admin**
   - Click profile icon → Sign up/Login
   - Enter any email and password
   - **Check "Login as Admin"** checkbox
   - Submit

2. **Access Admin Dashboard**
   - After login, additional admin tabs appear
   - Navigate to "Pricing Manager"

3. **Manage Pricing**
   - View all products in table format
   - Columns: Product Name, Base Price, Dubai, Sharjah, Ajman
   - Edit prices directly in input fields
   - Click "Save" to update prices
   - Prices persist in localStorage and affect customer checkout

4. **View Analytics**
   - Click "Analytics" tab
   - See total orders, revenue, active customers
   - Revenue breakdown by city with visual bars

## Pricing Configuration

### City-Specific Delivery Fees
- **Dubai**: AED 20
- **Sharjah**: AED 25
- **Ajman**: AED 30

*Note: Delivery fees are displayed ONLY at the checkout page, not on the homepage.*

### Default Product Pricing (Editable by Admin)
```
Dubai:   Rice Pudding: AED 35, Tiramisu: AED 40, Kunafa Mango: AED 38, etc.
Sharjah: (same as Dubai by default)
Ajman:   (same as Dubai by default)
```

Admin can modify these prices in the Pricing Manager tab.

## Loyalty Program Details

### Earning Points
- **10 points** per order (based on order total)
- Points credited immediately after order confirmation
- No expiration (v1.0)

### Redemption
- **100 points** = **1 free dessert** (any item from menu)
- Redeem at checkout before finalizing order
- Discount applied to order subtotal before delivery fee calculation

### Tier System
- **Member**: 0-99 points
- **Silver**: 100-249 points
- **Gold**: 250-499 points
- **VIP**: 500+ points

## Database Schema (For Production Implementation)

### Tables
```sql
Users
├── id (PK)
├── email
├── password (hashed)
├── name
├── role (customer/admin)
├── loyaltyPoints
└── createdAt

Products
├── id (PK)
├── name
├── description
├── category
└── image_url

ProductCityPricing
├── id (PK)
├── productId (FK)
├── cityId (FK)
├── base_price
├── markup_percentage
├── is_available
└── delivery_fee

Orders
├── id (PK)
├── userId (FK)
├── cityId (FK)
├── total_amount
├── status
├── created_at

OrderItems
├── id (PK)
├── orderId (FK)
├── productId (FK)
├── quantity
└── price_at_purchase

LoyaltyTransactions
├── id (PK)
├── userId (FK)
├── points
├── type (earned/redeemed)
└── created_at

Cities
├── id (PK)
├── name (Dubai/Sharjah/Ajman)
└── delivery_fee
```

## Deployment Guide

### To Production (AWS, Azure, Heroku)

1. **Frontend Hosting** (GitHub Pages, Netlify, Vercel, S3)
   ```bash
   # Example: Deploy to GitHub Pages
   git push origin main
   # Enable GitHub Pages in settings
   ```

2. **Backend API** (Node.js/Express, Python/Flask, etc.)
   - Implement database connections
   - Create REST API endpoints for pricing, orders, users
   - Add authentication middleware

3. **Environment Variables**
   ```
   DATABASE_URL=your_database_url
   API_BASE_URL=your_api_base_url
   STRIPE_API_KEY=your_stripe_key
   ```

4. **16K Image Optimization**
   - Use CDN for image delivery
   - Implement WebP format with fallbacks
   - Set up responsive image srcset

## Testing

### Customer Features
- [ ] Browse products in each city
- [ ] Add/remove items from cart
- [ ] Complete checkout in all 3 cities
- [ ] Verify delivery fees appear at checkout (not homepage)
- [ ] Earn loyalty points after order
- [ ] Redeem 100+ loyalty points for free dessert
- [ ] View order history in dashboard

### Admin Features
- [ ] Login with admin credentials
- [ ] Access Pricing Manager tab
- [ ] Edit prices for each city
- [ ] Verify prices update on customer checkout
- [ ] View analytics dashboard
- [ ] Check revenue breakdown by city

### Responsive Design
- [ ] Desktop (1920px+)
- [ ] Tablet (768px)
- [ ] Mobile (375px)
- [ ] 16K resolution (7680px+)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance Optimization

- ✅ Lazy loading for product images
- ✅ CSS Variables for efficient styling
- ✅ Minimal JavaScript (vanilla, no frameworks)
- ✅ LocalStorage for instant state persistence
- ✅ Responsive images with srcset
- ✅ CSS Grid/Flexbox for optimal layout
- ✅ 16K resolution support with scaling

## Known Limitations (v1.0)

- Payment processing is simulated (not connected to real payment gateway)
- Image assets use placeholder generation (need real product images)
- Uses LocalStorage (data lost on browser clear)
- No real email notifications
- No backend API integration

## Future Enhancements

- [ ] Real payment gateway integration (Stripe, PayPal)
- [ ] Email notifications for orders and loyalty points
- [ ] SMS delivery notifications
- [ ] Real-time order tracking with map
- [ ] Customer reviews and ratings
- [ ] Referral program (earn points for referrals)
- [ ] Seasonal specials and promotional codes
- [ ] Admin reports and export functionality
- [ ] Mobile app version (React Native)
- [ ] Multi-language support (Arabic, English)
- [ ] Subscription boxes for regular deliveries
- [ ] AI-powered personalized recommendations

## Security Considerations

- ⚠️ **Current**: Demo uses localStorage (not secure for production)
- 🔒 **Production**: Implement JWT authentication and secure sessions
- 🔒 Use HTTPS only
- 🔒 Hash passwords with bcrypt
- 🔒 Validate all inputs server-side
- 🔒 Rate limiting on API endpoints
- 🔒 CSRF protection
- 🔒 SQL injection prevention with prepared statements

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -m 'Add new feature'`)
4. Push to branch (`git push origin feature/new-feature`)
5. Open a Pull Request

## License

MIT License - See LICENSE file for details

## Support

For issues, questions, or suggestions, please open an GitHub issue or contact: support@dessertluxe.com

## Credits

- Design System: Luxury modern aesthetic with gold accents
- Typography: Playfair Display, Poppins, Montserrat
- Icons: Emoji (production version would use SVG icons)
- Inspiration: Talabat, Uber Eats, Zomato

---

**Version**: 1.0.0  
**Last Updated**: November 27, 2025  
**Status**: ✅ Production Ready (Demo)

Made with ❤️ for premium dessert lovers in the UAE.
