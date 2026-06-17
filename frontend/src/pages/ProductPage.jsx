import { Check, Heart, Minus, Plus, RefreshCcw, ShieldCheck, ShoppingBag, Star, Truck } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { useStore } from "../context/StoreContext";

export function ProductPage() {
  const { id } = useParams();
  const { products, addToCart, wishlist, toggleWishlist } = useStore();
  const [quantity, setQuantity] = useState(1);
  const product = products.find((item) => item._id === id);
  if (!product) return <div className="empty-page"><h1>Product not found</h1><Link to="/shop">Return to shop</Link></div>;
  const saved = wishlist.some((item) => item._id === product._id);
  const related = products.filter((item) => item.category === product.category && item._id !== id).slice(0, 4);

  return (
    <div className="container page-space">
      <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span><span>{product.name}</span></div>
      <section className="product-detail">
        <div className="detail-image"><img src={product.image} alt={product.name} /></div>
        <div className="detail-copy">
          <div style={{ fontSize: "14px", color: "var(--text-muted)", marginBottom: "8px" }}>
            Category: <strong>{product.category}</strong> | Brand: <strong>{product.brand}</strong>
          </div>
          <h1>{product.name}</h1>
          <div className="detail-rating"><span><Star size={15} fill="currentColor" /> {product.rating}</span><a href="#reviews">{product.reviewCount} reviews</a></div>
          <div className="detail-price">
            <strong>₹{product.price.toLocaleString("en-IN")}</strong>
            {product.comparePrice && (
              <>
                <del>₹{product.comparePrice.toLocaleString("en-IN")}</del>
                <span style={{ fontSize: "13px", marginLeft: "10px", color: "var(--secondary-color)" }}>
                  (Save ₹{(product.comparePrice - product.price).toLocaleString("en-IN")})
                </span>
              </>
            )}
          </div>
          <p className="detail-description">{product.description}</p>
          <ul className="feature-list"><li><Check />Thoughtfully tested for everyday use</li><li><Check />One-year manufacturer warranty</li><li><Check />Packed with minimal plastic</li></ul>
          <div className="stock-row"><i></i>{product.stock < 10 ? `Only ${product.stock} left in stock` : "In stock and ready to ship"}</div>
          <div className="buy-row">
            <div className="quantity">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(Math.min(product.stock, 10, quantity + 1))}><Plus size={16} /></button>
            </div>
            <button className="button primary grow" onClick={() => addToCart(product, quantity)}><ShoppingBag size={18} /> Add to Cart</button>
            <button className={`button secondary ${saved ? "saved" : ""}`} onClick={() => toggleWishlist(product)}>
              {saved ? "♥ Saved" : "♡ Wishlist"}
            </button>
          </div>
          <div className="detail-trust"><span><Truck size={16} />Free delivery over ₹999</span><span><RefreshCcw size={16} />7-day returns</span><span><ShieldCheck size={16} />Secure checkout</span></div>
        </div>
      </section>
      <section className="reviews" id="reviews">
        <div><h2>Customer Reviews</h2></div>
        <article><div className="stars">★★★★★</div><p>“It arrived quickly, feels much better made than I expected, and the little details are genuinely thoughtful.”</p><strong>Riya M.</strong><span>Verified buyer</span></article>
        <article><div className="stars">★★★★★</div><p>“Exactly what I needed without spending hours comparing a hundred nearly identical options.”</p><strong>Arjun K.</strong><span>Verified buyer</span></article>
      </section>
      {related.length > 0 && <section className="section"><div className="section-heading"><div><h2>You May Also Like</h2></div></div><div className="product-grid">{related.map((item) => <ProductCard key={item._id} product={item} />)}</div></section>}
    </div>
  );
}

