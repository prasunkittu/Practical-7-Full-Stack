# Practical Submission Guide & Viva Questions

## Submission Requirements Checklist

### 1. Project Files
- [ ] Complete React project folder (product-app)
- [ ] All source code files (.jsx, .css, .jsx)
- [ ] package.json with all dependencies
- [ ] README.md with documentation

### 2. Screenshots to Submit

#### Product List Page
- Shows 20 products in grid layout
- Each product card displays:
  - Product image
  - Product title (truncated)
  - Category
  - Price (in green)
  - Rating with stars (⭐)
  - "View Details" button
  - "Add to Cart" button
- Header with logo and cart count (showing 0 initially)

#### Product Detail Page
- Full product information
- Large product image on left
- Product details on right:
  - Title
  - Category badge
  - Rating and review count
  - Full description
  - Price highlighted in green
  - "Add to Cart" and "View Cart" buttons
- "Back to Products" link

#### Cart Page
- Table with columns:
  - Product (with image)
  - Price
  - Quantity (input field)
  - Total (quantity × price)
  - Action (Remove button)
- Summary box on right showing:
  - Subtotal
  - Shipping ($10.00)
  - Tax (10% calculation)
  - Total (in green)
  - "Proceed to Checkout" button
  - "Continue Shopping" button
- Empty cart message if no items

#### Checkout Page
- Form on left with fields:
  - Full Name (text input)
  - Email (email input)
  - Address (text input)
  - City (text input)
  - Zip Code (text input)
  - Payment Method (dropdown with options)
  - "Place Order" button
- Summary on right showing:
  - List of all items with quantities
  - Subtotal
  - Tax
  - Shipping
  - Grand Total
- Success page after order:
  - Checkmark icon
  - "Order Placed Successfully!" message
  - "Redirecting to home..." message

### 3. Source Code

Ensure your submission includes:

#### `/src/context/CartContext.jsx`
- CartProvider component
- Cart state management
- addToCart function (with quantity increment)
- removeFromCart function
- updateQuantity function
- getTotalPrice function
- clearCart function

#### `/src/components/Header.jsx`
- Navigation header
- Logo/brand name
- Links to home and cart
- Cart item counter

#### `/src/components/ProductList.jsx`
- Fetch products from API using Axios
- Display in grid layout
- Show loading state
- Handle errors
- Add to cart functionality

#### `/src/components/ProductDetail.jsx`
- Get product ID from URL parameters
- Fetch single product from API
- Display full product information
- Category, rating, description
- Add to cart button
- Link to cart

#### `/src/components/Cart.jsx`
- Display cart items in table
- Quantity input for each item
- Remove button for each item
- Cart summary calculations
- Empty cart handling
- Link to checkout

#### `/src/components/Checkout.jsx`
- Form with validation
- Email validation
- All required fields
- Payment method dropdown
- Order summary display
- Success message after submission
- Cart clearing after order

#### `/src/App.jsx`
- BrowserRouter setup
- Routes configuration:
  - / → ProductList
  - /product/:id → ProductDetail
  - /cart → Cart
  - /checkout → Checkout
- CartProvider wrapping

#### CSS Files
- Professional styling
- Responsive design
- Hover effects
- Color scheme consistency
- Error and loading states

---

## Viva Questions & Expected Answers

### Conceptual Questions

**1. What is Context API and why did we use it?**

Expected Answer:
- Context API is React's built-in solution for global state management
- Avoids prop drilling (passing props through many levels)
- Used for cart management because:
  - Cart data needs to be accessed from multiple components
  - Prevents passing cart props through all components
  - Centralizes cart logic in one place
  - Easier to maintain and scale

**2. Explain the difference between state and props.**

Expected Answer:
- Props:
  - Data passed from parent to child component
  - Read-only (immutable)
  - Used for one-way data flow
  - Example: product data from ProductList to ProductCard
  
- State:
  - Data internal to a component
  - Can be changed using setState/hooks
  - Triggers re-render when changed
  - Example: cart items, form inputs

**3. How does React Router work in this project?**

Expected Answer:
- React Router enables client-side navigation
- BrowserRouter wraps the entire app
- Routes component defines all routes
- Route component maps paths to components
- useParams() hook gets URL parameters
- No page refresh, seamless navigation
- Browser history management

**4. What is the purpose of useEffect hook?**

Expected Answer:
- Handles side effects in functional components
- Fetches data when component mounts
- Dependencies array controls when it runs:
  - Empty array [] = runs once on mount
  - [id] = runs when id changes
  - No array = runs on every render
- Alternative to class component lifecycle methods

**5. Explain the cart functionality - how is quantity handled?**

Expected Answer:
- When adding product:
  - Check if product already exists in cart
  - If yes, increment quantity by 1
  - If no, add product with quantity = 1
- When updating quantity:
  - Find product by ID
  - Set new quantity value
  - If quantity = 0, remove item
- getTotalPrice calculates: sum of (price × quantity)

### Code Implementation Questions

**6. How do you fetch data from the API?**

Expected Answer:
```jsx
useEffect(() => {
  axios.get("https://fakestoreapi.com/products")
    .then(res => setProducts(res.data))
    .catch(err => setError(err.message))
}, [])
```
- Use axios.get() to fetch from endpoint
- .then() handles successful response
- .catch() handles errors
- useEffect runs on component mount

**7. How do you access cart context in a component?**

Expected Answer:
```jsx
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function MyComponent() {
  const { cart, addToCart } = useContext(CartContext);
  // Now can use cart, addToCart, etc.
}
```

**8. Explain form validation in checkout.**

Expected Answer:
- Check if all required fields are filled
- Email validation using HTML5 type="email"
- Prevent submission if validation fails
- Show alert message to user
- Submit only when all fields valid
- Destructure form data from state object

**9. How do you handle dynamic routes like /product/:id?**

Expected Answer:
- Route definition: `<Route path="/product/:id" ... />`
- Access parameter: `const { id } = useParams()`
- Use id to fetch specific product: `axios.get(.../${id})`
- URL changes when navigating: `/product/1`, `/product/5`

**10. What happens when user clicks "Place Order"?**

Expected Answer:
- Form validation runs
- If valid, order data is processed
- Cart is cleared using clearCart()
- Success message displayed
- User redirected to home after 3 seconds
- Cart count resets to 0

### Design & UX Questions

**11. How is the app made responsive?**

Expected Answer:
- CSS media queries at 768px breakpoint
- Grid layout uses auto-fill: `grid-template-columns: repeat(auto-fill, minmax(250px, 1fr))`
- Flex containers change direction
- Font sizes adjust for mobile
- Touch-friendly button sizes
- Mobile: single column, Desktop: multiple columns

**12. What error states did you implement?**

Expected Answer:
- Loading state while fetching data
- Error message if API fails
- Empty cart message
- Product not found message
- Form validation errors
- All displayed with appropriate styling

**13. Explain the cart summary calculation.**

Expected Answer:
- Subtotal: sum of all (price × quantity)
- Shipping: fixed $10
- Tax: 10% of subtotal
- Grand Total: Subtotal + Tax + Shipping
- Formula shown clearly in cart and checkout

**14. How does the header cart count update in real-time?**

Expected Answer:
- Header uses CartContext
- Reads cart array length
- Re-renders when context changes
- addToCart() updates context
- Component automatically updates
- Pure React reactivity

**15. What were the main challenges and how did you solve them?**

Expected Answer (examples):
- Challenge: Prop drilling → Solution: Used Context API
- Challenge: Multiple API calls → Solution: Proper useEffect dependencies
- Challenge: Cart persistence → Solution: Could use localStorage (extension)
- Challenge: Form validation → Solution: Check before submit
- Challenge: Responsive design → Solution: CSS media queries

### Technical Depth Questions

**16. How would you add localStorage to persist cart?**

Expected Answer:
```jsx
// Save to localStorage when cart changes
useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(cart));
}, [cart]);

// Restore from localStorage on mount
useEffect(() => {
  const savedCart = localStorage.getItem('cart');
  if (savedCart) setCart(JSON.parse(savedCart));
}, []);
```

**17. What would you do to add a search feature?**

Expected Answer:
- Add search input in ProductList
- Filter products based on search term
- Search through title, description, category
- Update on every keystroke
- Show "No results found" if empty
- Could also be done on API side with query parameter

**18. How would you implement product sorting?**

Expected Answer:
- Add dropdown for sort options
- Sort by: price (low-high), price (high-low), rating, newest
- Use .sort() method on products array
- Price sort: `products.sort((a,b) => a.price - b.price)`
- Rating sort: `products.sort((a,b) => b.rating.rate - a.rating.rate)`

**19. How would you add user authentication?**

Expected Answer:
- Create login/register pages
- Use Context API for user state
- Store JWT token
- Add protected routes
- Show user name in header
- Add logout button
- Include user info with orders

**20. What would you change for better performance?**

Expected Answer:
- Implement pagination (load 10 products at a time)
- Use React.memo() for product cards
- Lazy load images
- Debounce search input
- Cache API responses
- Split CSS into component-specific files

### Best Practices Questions

**21. Why is it important to have an empty dependency array in useEffect?**

Expected Answer:
- Without it: runs on every render (infinite loops possible)
- With []: runs only once on component mount
- With [dependency]: runs when dependency changes
- Prevents unnecessary API calls
- Prevents memory leaks

**22. What is the purpose of destroying/cleanup in useEffect?**

Expected Answer:
```jsx
useEffect(() => {
  // ... setup code
  return () => {
    // cleanup code
  }
}, [])
```
- Remove event listeners
- Cancel API requests
- Clear timers
- Prevent memory leaks

**23. Why is immutability important in React?**

Expected Answer:
- React compares old and new state
- Changes must be new objects
- Direct mutations don't trigger re-renders
- Example: `setCart([...cart, newItem])` not `cart.push(newItem)`
- Prevents bugs and unexpected behavior

**24. How would you optimize the product grid?**

Expected Answer:
- Use CSS Grid with auto-fit
- Lazy load images
- Virtualization for large lists
- Memoize product cards
- Use intersection observer
- Progressive image loading

**25. What testing would you add?**

Expected Answer:
- Unit tests for CartContext
- Component tests for each component
- Integration tests for routing
- E2E tests for checkout flow
- Mock Axios calls
- Test loading and error states

---

## Common Student Issues & Solutions

### Issue 1: Cart not updating in header
**Solution:** Ensure Header uses `useContext(CartContext)` and cart length is displayed

### Issue 2: Product detail returns undefined
**Solution:** Check useParams() is correctly getting the id parameter

### Issue 3: API calls failing
**Solution:** Verify internet connection, check API endpoint, review error message

### Issue 4: Form submission not working
**Solution:** Check all validation conditions, ensure <form> has onSubmit handler

### Issue 5: Routes not working
**Solution:** Verify BrowserRouter wraps everything, check Route paths match links

### Issue 6: Quantity not updating
**Solution:** Ensure updateQuantity function uses correct state update pattern

### Issue 7: Total price calculation wrong
**Solution:** Check getTotalPrice() uses correct formula: price × quantity for each item

### Issue 8: Responsive layout broken
**Solution:** Check CSS media queries, verify grid template columns, test zoom levels

---

## Sample Evaluation Rubric

| Criteria | Points | Details |
|----------|--------|---------|
| Project Structure | 10 | Folders, files organized properly |
| Components | 20 | All 5 components implemented correctly |
| Routing | 10 | React Router configured, all routes work |
| API Integration | 10 | Axios calls work, data displays |
| Context API | 10 | Cart state management functional |
| Styling | 10 | Professional design, responsive |
| Forms & Validation | 10 | Checkout form with validation |
| Functionality | 15 | All features work end-to-end |
| Code Quality | 5 | Clean, readable, well-commented |
| **Total** | **100** | |

---

## What Makes a Perfect Project?

✅ All components working correctly
✅ Clean, organized code structure
✅ Professional styling with good UX
✅ Proper error handling and loading states
✅ Form validation working
✅ Cart functionality seamless
✅ Responsive on all devices
✅ Good documentation
✅ Comments explaining complex logic
✅ No console errors

---

Created for Educational Purposes 🎓
