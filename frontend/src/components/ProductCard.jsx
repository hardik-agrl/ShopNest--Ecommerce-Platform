import { Heart, ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const saved = wishlist.some((item) => item._id === product._id);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product._id}`}>
          <img src={product.image} alt={product.name} />
        </Link>
      </div>
      <div className="product-info">
        <div className="product-meta">
          <span>{product.brand}</span>
          <span className="rating"><Star size={13} fill="currentColor" /> {product.rating}</span>
        </div>
        <Link className="product-name" to={`/product/${product._id}`}>{product.name}</Link>
        <div className="product-price-row">
          <div>
            <strong>₹{product.price.toLocaleString("en-IN")}</strong>
            {product.comparePrice && <del>₹{product.comparePrice.toLocaleString("en-IN")}</del>}
          </div>
          <button
            className="text-link"
            style={{ fontSize: "12px", border: "none", cursor: "pointer", background: "none" }}
            onClick={() => toggleWishlist(product)}
          >
            {saved ? "♥ Saved" : "♡ Wishlist"}
          </button>
        </div>
        <button className="button primary full" style={{ marginTop: "12px", padding: "8px" }} onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}

