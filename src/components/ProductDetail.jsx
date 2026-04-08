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
