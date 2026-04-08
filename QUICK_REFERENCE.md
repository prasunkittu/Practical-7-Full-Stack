# Quick Reference Guide - Product Store App

## 📁 Project File Structure

```
product-app/
│
├── 📄 package.json                 # Project dependencies & scripts
├── 📄 vite.config.js              # Vite build configuration
├── 📄 index.html                   # Main HTML file
├── 📄 README.md                    # Project documentation
├── 📄 SUBMISSION_GUIDE.md          # This guide
│
└── 📁 src/                         # Source code folder
    ├── 📄 main.jsx                 # App entry point
    ├── 📄 App.jsx                  # Main app with routing
    ├── 📄 App.css                  # App styling
    ├── 📄 index.css                # Global styles
    │
    ├── 📁 components/              # React components
    │   ├── 📄 Header.jsx           # Navigation header
    │   ├── 📄 ProductList.jsx      # Product listing page
    │   ├── 📄 ProductDetail.jsx    # Single product view
    │   ├── 📄 Cart.jsx             # Shopping cart page
    │   └── 📄 Checkout.jsx         # Checkout form page
    │
    └── 📁 context/                 # Global state
        └── 📄 CartContext.jsx      # Cart state management
```

## 🔑 Key File Descriptions

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Lists dependencies (react, react-router-dom, axios) |
| `vite.config.js` | Vite build tool configuration |
| `index.html` | Main HTML template |

### Source Files

#### `src/App.jsx` (Main App - START HERE)
- Sets up React Router with all routes
- Wraps everything in CartProvider
- Defines page routes:
  - `/` → ProductList
  - `/product/:id` → ProductDetail
  - `/cart` → Cart
  - `/checkout` → Checkout

#### `src/App.css`
- All styling for components
- Responsive design
- Color scheme
- Button styles
- Layout styles

#### `src/index.css`
- Global styles
- Reset styles
- Base element styling

### Components (in `src/components/`)

#### `Header.jsx`
- Navigation bar at top
- Shows logo and home link
- Cart link with item count
- Uses CartContext to get cart length

#### `ProductList.jsx`
- Fetches products from API
- Displays products in grid
- Each product has:
  - Image
  - Title
  - Price
  - Rating
  - "View Details" button
  - "Add to Cart" button

#### `ProductDetail.jsx`
- Shows full product information
- Gets product ID from URL
- Fetches that specific product from API
- Displays full description
- "Add to Cart" and "View Cart" buttons

#### `Cart.jsx`
- Shows all items in cart
- Table with product info
- Quantity input fields
- Remove buttons
- Cart summary box:
  - Subtotal
  - Shipping
  - Tax
  - Total
- "Checkout" and "Continue Shopping" buttons

#### `Checkout.jsx`
- Form for shipping info:
  - Name
  - Email
  - Address
  - City
  - Zip Code
  - Payment Method
- Order summary on side
- Validation before submit
- Success message after submit

### State Management (`src/context/`)

#### `CartContext.jsx`
- Global cart state using Context API
- CartProvider component
- Functions:
  - `addToCart(product)` - Add product to cart
  - `removeFromCart(productId)` - Remove from cart
  - `updateQuantity(productId, qty)` - Change quantity
  - `getTotalPrice()` - Calculate total
  - `clearCart()` - Empty cart

---

## 🚀 Running the Project

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📊 Data Flow

```
FakeStore API
    ↓
ProductList & ProductDetail (fetch data)
    ↓
Display Products → User clicks "Add to Cart"
    ↓
CartContext (manages global cart state)
    ↓
Header (shows cart count)
Cart Page (shows all items)
Checkout Page (processes order)
```

---

## 🔗 API Endpoints Used

```
GET https://fakestoreapi.com/products
→ Returns array of 20 products

GET https://fakestoreapi.com/products/:id
→ Returns single product by ID
```

**Product Object Structure:**
```json
{
  "id": 1,
  "title": "Product Name",
  "price": 109.95,
  "description": "Product description...",
  "category": "electronics",
  "image": "https://...",
  "rating": {
    "rate": 3.9,
    "count": 120
  }
}
```

---

## 🎯 Component Props & Functions

### Header Component
```jsx
// Uses CartContext
const { cart } = useContext(CartContext);
// Displays: cart.length
```

### ProductList Component
```jsx
// State
const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

// From Context
const { addToCart } = useContext(CartContext);
```

### ProductDetail Component
```jsx
// From URL
const { id } = useParams();

// State
const [product, setProduct] = useState(null);
const [loading, setLoading] = useState(true);

// From Context
const { addToCart } = useContext(CartContext);
```

### Cart Component
```jsx
// From Context
const { cart, removeFromCart, updateQuantity, getTotalPrice } = useContext(CartContext);
```

### Checkout Component
```jsx
// From Context
const { cart, getTotalPrice, clearCart } = useContext(CartContext);

// State
const [formData, setFormData] = useState({
  name: "",
  email: "",
  address: "",
  city: "",
  zipCode: "",
  paymentMethod: "credit-card"
});
```

---

## 🔔 Important Hooks Used

| Hook | Purpose | Example |
|------|---------|---------|
| `useState` | Component state | `const [products, setProducts] = useState([])` |
| `useEffect` | Fetch data on mount | `useEffect(() => { fetch... }, [])` |
| `useContext` | Access global state | `const { cart } = useContext(CartContext)` |
| `useParams` | Get URL parameters | `const { id } = useParams()` |
| `useNavigate` | Programmatic navigation | `navigate('/')` |

---

## 🎨 CSS Classes Used

### Header
- `.header` - Header container
- `.header-container` - Centered content
- `.logo` - Logo text
- `.nav` - Navigation links
- `.nav-link` - Individual links
- `.cart-link` - Special cart link styling

### Products
- `.container` - Max-width wrapper
- `.products-grid` - Grid layout
- `.product-card` - Each product card
- `.product-image` - Image container
- `.product-info` - Product details
- `.price` - Price text
- `.rating` - Rating badge

### Cart
- `.cart-container` - Main grid layout
- `.cart-items` - Items table
- `.cart-table` - Table styling
- `.cart-summary` - Summary sidebar
- `.summary-row` - Summary line
- `.summary-row.total` - Total row

### Forms
- `.form-group` - Form field wrapper
- `.form-row` - Grid row of fields
- `.quantity-input` - Quantity input

### Buttons
- `.btn` - Base button
- `.btn-primary` - Purple button
- `.btn-success` - Green button
- `.btn-danger` - Red button
- `.btn-secondary` - Gray button
- `.btn-large` - Full-width button

---

## 🐛 Debugging Tips

### Check these if something doesn't work:

1. **Components not rendering?**
   - Check import statements
   - Verify component names match
   - Check useContext imports

2. **Routes not working?**
   - Verify BrowserRouter wraps everything
   - Check Route paths match Link to
   - Verify components are imported

3. **API not fetching?**
   - Check network tab in DevTools
   - Verify endpoint URL
   - Check error message in console

4. **Cart not updating?**
   - Check CartContext provider
   - Verify useContext is used correctly
   - Check state update functions

5. **Styling not applied?**
   - Check CSS file is imported
   - Verify class names match
   - Check media queries
   - Open DevTools and inspect

### DevTools Tips:
```
1. Open browser DevTools (F12)
2. Console tab - check for errors
3. Network tab - check API calls
4. Components tab - inspect React component tree
5. Application tab - check localStorage
```

---

## 📝 Common Code Patterns

### Fetching Data
```jsx
useEffect(() => {
  axios.get(url)
    .then(res => setData(res.data))
    .catch(err => setError(err.message))
    .finally(() => setLoading(false));
}, []);
```

### Using Context
```jsx
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const { cart, addToCart } = useContext(CartContext);
```

### Dynamic Routing
```jsx
<Route path="/product/:id" element={<ProductDetail />} />

// Inside component:
const { id } = useParams();
```

### Form Handling
```jsx
const [form, setForm] = useState({ name: "", email: "" });

const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};

const handleSubmit = (e) => {
  e.preventDefault();
  // Process form
};
```

---

## ✅ Testing Checklist

Before submitting, verify:

- [ ] App loads without errors
- [ ] Can view product list
- [ ] Can click product and see details
- [ ] Can add products to cart
- [ ] Cart count updates in header
- [ ] Cart page shows all items
- [ ] Can adjust quantities
- [ ] Can remove items from cart
- [ ] Cart calculations are correct
- [ ] Can proceed to checkout
- [ ] Checkout form validates
- [ ] Order confirmation appears
- [ ] Cart clears after order
- [ ] Can navigate between pages
- [ ] App is responsive (test on mobile)
- [ ] No console errors

---

## 🎓 Learning Path

1. **Start with:** `src/App.jsx` - understand routing
2. **Then:** `src/components/Header.jsx` - simple component
3. **Then:** `src/context/CartContext.jsx` - state management
4. **Then:** `src/components/ProductList.jsx` - API fetching
5. **Then:** `src/components/Cart.jsx` - working with context
6. **Finally:** `src/components/Checkout.jsx` - forms & validation

---

## 📚 Resources

- **React Docs:** https://react.dev
- **React Router:** https://reactrouter.com
- **Axios:** https://axios-http.com
- **FakeStore API:** https://fakestoreapi.com/docs
- **Vite Docs:** https://vitejs.dev

---

## 🆘 Getting Help

1. Check the console for error messages (F12)
2. Read the README.md thoroughly
3. Check components for comments
4. Review the submission guide
5. Look at similar code in other components

---

**Happy Coding! You've got this! 🚀**
