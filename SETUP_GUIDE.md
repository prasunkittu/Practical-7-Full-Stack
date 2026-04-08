# Step-by-Step Setup Guide for Students

## Complete Instructions to Build the Project from Scratch

---

## Part 1: Initial Project Setup (Steps 1-3)

### Step 1: Create React Project with Vite

Open your terminal and run:

```bash
npm create vite@latest product-app -- --template react
```

When prompted:
- **Project name:** product-app
- **Select framework:** React
- **Select variant:** JavaScript

### Step 2: Navigate to Project and Install Dependencies

```bash
cd product-app
npm install
```

This installs all basic dependencies from `package.json`

### Step 3: Install Required Libraries

```bash
npm install react-router-dom axios
```

This adds:
- **react-router-dom** - For routing (navigate between pages)
- **axios** - For making API calls

---

## Part 2: Create Folder Structure (Step 4)

Inside the `src` folder, create two new folders:

```bash
# From the project root
mkdir src/components
mkdir src/context
```

Your `src` folder should now look like:
```
src/
├── components/
├── context/
├── App.jsx
├── App.css
├── index.css
├── main.jsx
└── assets/
```

---

## Part 3: Create Context for Cart State (Step 5)

Create file: `src/context/CartContext.jsx`

```jsx
import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(
        cart.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        getTotalPrice,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
```

**What this does:**
- Creates global cart state
- Manages add, remove, update, and clear operations
- Makes cart accessible to all components

---

## Part 4: Create Components (Step 6)

### Component 1: Header.jsx
Create file: `src/components/Header.jsx`

```jsx
import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Header() {
  const { cart } = useContext(CartContext);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          🛍️ Product Store
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/cart" className="nav-link cart-link">
            🛒 Cart ({cart.length})
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
```

### Component 2: ProductList.jsx
Create file: `src/components/ProductList.jsx`

```jsx
import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch products");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="container">
      <h1>Product List</h1>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="product-info">
              <h3>{product.title.substring(0, 50)}...</h3>
              <p className="category">{product.category}</p>
              <p className="description">
                {product.description.substring(0, 100)}...
              </p>
              <div className="product-footer">
                <span className="price">${product.price.toFixed(2)}</span>
                <div className="rating">⭐ {product.rating.rate}</div>
              </div>
              <div className="product-actions">
                <Link to={`/product/${product.id}`} className="btn btn-primary">
                  View Details
                </Link>
                <button
                  onClick={() => addToCart(product)}
                  className="btn btn-success"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
```

### Component 3: ProductDetail.jsx
Create file: `src/components/ProductDetail.jsx`

```jsx
import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch product details");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="loading">Loading product...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!product) return <div className="error">Product not found</div>;

  return (
    <div className="container">
      <Link to="/" className="btn btn-secondary">
        ← Back to Products
      </Link>
      <div className="product-detail">
        <div className="detail-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="detail-info">
          <h1>{product.title}</h1>
          <p className="detail-category">
            <strong>Category:</strong> {product.category}
          </p>
          <div className="detail-rating">
            <strong>Rating:</strong> ⭐ {product.rating.rate} ({product.rating.count} reviews)
          </div>
          <p className="detail-description">
            <strong>Description:</strong>
            <br />
            {product.description}
          </p>
          <div className="detail-price">
            <h2>${product.price.toFixed(2)}</h2>
          </div>
          <div className="detail-actions">
            <button
              onClick={() => addToCart(product)}
              className="btn btn-success btn-large"
            >
              Add to Cart
            </button>
            <Link to="/cart" className="btn btn-primary btn-large">
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
```

### Component 4: Cart.jsx
Create file: `src/components/Cart.jsx`

```jsx
import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } =
    useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="container">
        <h1>Shopping Cart</h1>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <Link to="/" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Shopping Cart</h1>
      <div className="cart-container">
        <div className="cart-items">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="cart-item-info">
                      <img src={item.image} alt={item.title} />
                      <span>{item.title.substring(0, 40)}...</span>
                    </div>
                  </td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        updateQuantity(item.id, parseInt(e.target.value))
                      }
                      className="quantity-input"
                    />
                  </td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="btn btn-danger"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="cart-summary">
          <h2>Cart Summary</h2>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${getTotalPrice().toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>$10.00</span>
          </div>
          <div className="summary-row">
            <span>Tax (10%):</span>
            <span>${(getTotalPrice() * 0.1).toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${(getTotalPrice() * 1.1 + 10).toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn btn-success btn-large">
            Proceed to Checkout
          </Link>
          <Link to="/" className="btn btn-secondary btn-large">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
```

### Component 5: Checkout.jsx
Create file: `src/components/Checkout.jsx`

[Due to length, refer to the complete file in the project. Copy the full Checkout.jsx content from the project files]

---

## Part 5: Setup Routing (Step 7)

Replace `src/App.jsx` with:

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Header from "./components/Header";
import "./App.css";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
```

**Key points:**
- CartProvider wraps everything (provides cart context)
- BrowserRouter enables routing
- Routes define which component shows for each path

---

## Part 6: Apply Styling (Step 8)

Replace `src/App.css` with comprehensive styles (see project file)
Replace `src/index.css` with global styles (see project file)

---

## Part 7: Run the Project (Step 9)

```bash
npm run dev
```

You'll see:
```
  ➜  Local:   http://localhost:5173/
```

Open that URL in your browser!

---

## ✅ Testing Checklist (Step 10)

Before considering your project complete:

- [ ] App loads at http://localhost:5173
- [ ] Product list displays 20 products
- [ ] Can click "View Details" on a product
- [ ] Product detail page shows full information
- [ ] "Add to Cart" button works
- [ ] Cart count in header updates
- [ ] Cart page shows all added items
- [ ] Can adjust quantities in cart
- [ ] Can remove items from cart
- [ ] Cart summary calculates correctly
- [ ] "Proceed to Checkout" button works
- [ ] Checkout form displays
- [ ] Form validation prevents empty submission
- [ ] Order confirmation appears after submit
- [ ] Cart clears after successful order
- [ ] Mobile responsive (test at 768px width)
- [ ] No errors in browser console (F12)

---

## 🔧 Common Issues & Fixes

### Issue: Port 5173 is already in use

```bash
npm run dev -- --port 3000
```

### Issue: Module not found errors

```bash
# Clear and reinstall
rm -r node_modules package-lock.json
npm install
npm install react-router-dom axios
```

### Issue: Components not updating

- Restart dev server: Stop it (Ctrl+C) and run `npm run dev` again
- Check browser DevTools Console for errors (F12)

### Issue: API giving 404 errors

- Check internet connection
- Verify endpoint: `https://fakestoreapi.com/products`
- The API should be publicly accessible

---

## 📝 Final Submission

Your submission should include:

1. **Complete project folder** (`product-app/`)
2. **README explaining the project**
3. **Screenshots of:**
   - Product List page
   - Product Detail page
   - Cart page
   - Checkout page
4. **Source code** (just upload the folder)
5. **Brief explanation** of what you built

---

## 🎓 What You've Learned

After completing this, you understand:

✅ React component creation
✅ Hooks (useState, useEffect, useContext)
✅ React Router for navigation
✅ API integration with Axios
✅ Global state with Context API
✅ Form handling & validation
✅ CSS styling & responsive design
✅ Error handling & loading states

---

## 🚀 Next Steps (Extensions)

Once the basic project works, you can add:

1. **Search functionality** - Filter products
2. **Sorting** - Sort by price/rating
3. **Filtering** - Filter by category
4. **LocalStorage** - Persist cart on refresh
5. **User Reviews** - Add ratings
6. **User Accounts** - Login page
7. **Order History** - Save past orders
8. **Product Wishlist** - Save favorites

---

**Good luck with your project! 🎉**

If you have questions, review the QUICK_REFERENCE.md and SUBMISSION_GUIDE.md files in your project!
