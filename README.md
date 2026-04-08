# Product Store - React Front-end Application

A complete e-commerce React application built with React Router, Axios, and Context API. This project demonstrates modern React development patterns including component-based architecture, API integration, routing, and global state management.

## 📋 Project Overview

This is a fully functional product listing and checkout application that includes:

- ✅ Product listing with grid layout
- ✅ Product detail view
- ✅ Shopping cart functionality
- ✅ Checkout with order form
- ✅ Global state management using Context API
- ✅ API integration with FakeStore API
- ✅ Responsive design
- ✅ Navigation between pages using React Router

## 🚀 Features

### 1. **Product List Page** (`/`)
- Displays all products from FakeStore API
- Shows product image, title, price, and rating
- Quick "Add to Cart" button on each product card
- "View Details" link to product detail page
- Loading and error handling

### 2. **Product Detail Page** (`/product/:id`)
- Full product information including description
- Product image, category, and ratings
- Add to Cart button
- Link back to products list
- Dynamic routing with product ID

### 3. **Shopping Cart** (`/cart`)
- Displays all items in the cart
- Quantity adjustment input
- Remove item functionality
- Cart summary with:
  - Subtotal
  - Shipping cost ($10)
  - Tax calculation (10%)
  - Grand total
- Proceed to checkout button
- Continue shopping button

### 4. **Checkout Page** (`/checkout`)
- Order form with fields for:
  - Full Name
  - Email
  - Address
  - City
  - Zip Code
  - Payment Method (dropdown)
- Order summary showing:
  - All cart items
  - Individual totals
  - Shipping, tax, and grand total
- Order confirmation page
- Form validation

## 📂 Project Structure

```
product-app/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header with cart count
│   │   ├── ProductList.jsx     # Product listing page
│   │   ├── ProductDetail.jsx   # Single product detail view
│   │   ├── Cart.jsx            # Shopping cart page
│   │   └── Checkout.jsx        # Checkout and order page
│   ├── context/
│   │   └── CartContext.jsx     # Global cart state management
│   ├── App.jsx                 # Main app with routing
│   ├── App.css                 # Component styling
│   ├── index.css               # Global styles
│   └── main.jsx                # App entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🛠️ Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Context API** - Global state management
- **CSS3** - Styling and responsive design

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **If cloning this project:**
```bash
cd product-app
npm install
npm run dev
```

2. **Create from scratch:**
```bash
npm create vite@latest product-app -- --template react
cd product-app
npm install react-router-dom axios
npm run dev
```

The app will be available at `http://localhost:5173/`

## 🔄 API Integration

The application uses the **FakeStore API** for product data:
- **Base URL:** `https://fakestoreapi.com`
- **Endpoint:** `GET /products` - Fetch all products
- **Endpoint:** `GET /products/:id` - Fetch single product

## 🎯 Context API - Cart Management

The `CartContext` manages:
- `cart` - Array of items in the cart
- `addToCart(product)` - Add/update product in cart
- `removeFromCart(productId)` - Remove item from cart
- `updateQuantity(productId, quantity)` - Change item quantity
- `getTotalPrice()` - Calculate subtotal
- `clearCart()` - Empty the cart

## 🛣️ Routing Setup

| Path | Component | Purpose |
|------|-----------|---------|
| `/` | ProductList | Display all products |
| `/product/:id` | ProductDetail | Show single product |
| `/cart` | Cart | Shopping cart view |
| `/checkout` | Checkout | Order form |

## 💻 Key Implementation Details

### State Management Pattern
```jsx
// Using Context API for global state
const { cart, addToCart, getTotalPrice } = useContext(CartContext);
```

### API Fetching
```jsx
// Using Axios for API calls
useEffect(() => {
  axios.get("https://fakestoreapi.com/products")
    .then(res => setProducts(res.data))
    .catch(err => setError(err.message));
}, []);
```

### Dynamic Routing
```jsx
// Using route parameters
const { id } = useParams();
// Fetches product based on URL ID
```

## 🌐 Responsive Design

- Mobile-first approach
- Breakpoint at 768px for tablets
- Full responsive grid layout
- Touch-friendly interface

## 📝 Component Overview

**Header** - Navigation with cart counter
**ProductList** - Grid of products from API
**ProductDetail** - Full product information
**Cart** - Items with quantity controls
**Checkout** - Order form with validation

## 🎓 Learning Resources

This project teaches:
1. React Hooks (useState, useEffect, useContext)
2. Component Composition
3. Props and State Management
4. React Router Navigation
5. API Integration with Axios
6. Form Handling & Validation
7. CSS Layout (Grid, Flexbox)
8. Error Handling

## 🚀 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 💡 Next Steps & Extensions

1. Add product filters by category
2. Implement search functionality
3. Add user authentication
4. Create order history
5. Add product reviews
6. Implement wishlist feature
7. Add discount codes
8. Backend API integration

## ✅ Project Checklist

- [x] React project with Vite
- [x] React Router setup
- [x] API integration with Axios
- [x] Context API for state management
- [x] Product List component
- [x] Product Detail component
- [x] Shopping Cart component
- [x] Checkout component
- [x] Responsive design
- [x] Form validation
- [x] Loading/Error states
- [x] Header/Navigation

## 📞 Troubleshooting

**Port 5173 already in use?**
```bash
npm run dev -- --port 3000
```

**Dependencies not installed?**
```bash
npm install
```

**Module not found errors?**
```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install
```

---

**Created for Educational Purposes** 🎓

