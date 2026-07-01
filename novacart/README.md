# NovaCart - Premium E-Commerce Platform

> **Everything You Love, Delivered Faster.**

A full-stack MERN e-commerce platform with premium UI/UX, JWT authentication, Stripe & Razorpay payments, and admin dashboard.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite, Tailwind CSS, Framer Motion, Redux Toolkit, React Router |
| **Backend** | Node.js, Express.js, Mongoose |
| **Database** | MongoDB |
| **Auth** | JWT, Google OAuth, Email OTP |
| **Payments** | Stripe, Razorpay |
| **Storage** | Cloudinary |

---

## Project Structure

```
novacart/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/      # Navbar, Footer
│   │   │   └── ui/          # ProductCard, StarRating, etc.
│   │   ├── context/         # ThemeContext (dark mode)
│   │   ├── data/            # 50 sample products
│   │   ├── layouts/         # MainLayout
│   │   ├── pages/           # All pages (Home, Products, Cart, etc.)
│   │   ├── redux/
│   │   │   ├── store.js
│   │   │   └── slices/      # cart, wishlist, auth, product slices
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── backend/
│   ├── config/              # DB, Cloudinary
│   ├── controllers/         # auth, product, order, cart, coupon
│   ├── middleware/          # auth, errorHandler
│   ├── models/              # User, Product, Order, Review, etc.
│   ├── routes/              # All API routes
│   ├── services/            # Email service
│   ├── utils/               # Token generator, seed data
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## Pages

### Public Pages
- **Home** - Hero carousel, categories, flash sale, trending products, reviews, newsletter
- **Products** - Filters (category, brand, price, rating), sort, grid/list view, pagination
- **Product Detail** - Image gallery with zoom, specs, reviews, related products
- **Cart** - Quantity controls, coupon codes, price breakdown
- **Checkout** - Address, payment method, order confirmation

### Authentication
- Login / Register (with Google OAuth)
- Forgot Password with OTP verification
- Email verification

### User Dashboard
- Profile management
- Order history & tracking
- Wishlist
- Saved addresses
- Notifications
- Settings

### Admin Dashboard
- Revenue & sales analytics charts
- Product management (CRUD)
- Order management with status updates
- Customer management
- Coupon management

---

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)
- Stripe/Razorpay accounts (for payments)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/novacart.git
cd novacart
```

2. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

3. **Install Backend Dependencies**
```bash
cd ../backend
npm install
```

4. **Configure Environment Variables**
```bash
cd backend
cp .env.example .env
# Edit .env with your credentials
```

5. **Seed the Database**
```bash
node utils/seed.js
```

6. **Run Development Servers**
```bash
# Backend (terminal 1)
cd backend
npm run dev

# Frontend (terminal 2)
cd frontend
npm run dev
```

7. **Open in browser**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Backend server port (default: 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | JWT signing secret |
| `JWT_EXPIRE` | JWT expiration (e.g., 30d) |
| `CLOUD_NAME` | Cloudinary cloud name |
| `CLOUD_API_KEY` | Cloudinary API key |
| `CLOUD_API_SECRET` | Cloudinary API secret |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `RAZORPAY_KEY_ID` | Razorpay key ID |
| `RAZORPAY_KEY_SECRET` | Razorpay key secret |
| `SMTP_HOST` | SMTP server host |
| `SMTP_PORT` | SMTP port |
| `SMTP_USER` | SMTP username |
| `SMTP_PASS` | SMTP password |
| `FRONTEND_URL` | Frontend URL for CORS |

---

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `POST /api/auth/verify-email` - Verify email with OTP
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with OTP
- `GET /api/auth/profile` - Get profile
- `PUT /api/auth/profile` - Update profile

### Products
- `GET /api/products` - List products (with filters, search, sort, pagination)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/my` - Get my orders
- `GET /api/orders` - Get all orders (admin)
- `PUT /api/orders/:id/status` - Update order status (admin)

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/:itemId` - Update quantity
- `DELETE /api/cart/:itemId` - Remove item

### Coupons
- `GET /api/coupons` - Get all coupons
- `POST /api/coupons/validate` - Validate coupon code

### Reviews
- `GET /api/reviews/product/:productId` - Get product reviews
- `POST /api/reviews` - Create review

### Admin
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/customers` - Customer list

---

## Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build
# Deploy dist/ folder to Vercel
```

### Backend → Render
1. Push backend to GitHub
2. Create new Web Service on Render
3. Set environment variables
4. Build: `npm install`
5. Start: `npm start`

### Database → MongoDB Atlas
1. Create cluster on MongoDB Atlas
2. Set up database user
3. Whitelist IP addresses
4. Use connection string in MONGO_URI

---

## Features

- **Premium UI/UX** - Apple/Nike inspired design with glassmorphism, soft shadows, animations
- **Dark Mode** - Full dark/light theme toggle with system preference detection
- **Responsive** - Mobile, tablet, laptop, and desktop layouts
- **Authentication** - JWT with HTTP-only cookies, Google OAuth, email verification
- **Product Catalog** - 50 sample products across 12 categories
- **Search & Filter** - Real-time search, multi-filter sidebar, price range slider
- **Shopping Cart** - Persistent cart with localStorage, coupon system
- **Checkout** - Multi-step checkout with Stripe/Razorpay integration
- **Wishlist** - Save favorite products with persistent storage
- **Compare Products** - Side-by-side product comparison
- **Reviews & Ratings** - Star ratings with review submission
- **Admin Dashboard** - Revenue charts, order management, product CRUD
- **SEO Optimized** - Meta tags, Open Graph, schema markup
- **Performance** - Code splitting, lazy loading, image optimization

---

## License

MIT
