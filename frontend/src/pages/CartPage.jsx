import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export function CartPage() {
  const { cart, cartSubtotal, updateQuantity, user } = useStore();
  const navigate = useNavigate();
  const shipping = cartSubtotal >= 999 ? 0 : 79;
  if (!cart.length) return <div className="empty-page"><ShoppingBag size={42} /><h1>Your bag is taking a breather.</h1><p>There are plenty of good things waiting in the shop.</p><Link className="button primary" to="/shop">Start browsing</Link></div>;

  return (
    <div className="container page-space">
      <div className="page-title"><span className="eyebrow plain">Your picks</span><h1>Shopping bag <small>({cart.length})</small></h1></div>
      <div className="cart-layout">
        <div className="cart-list">
          {cart.map((item) => (
            <article className="cart-item" key={item._id}>
              <Link to={`/product/${item._id}`}><img src={item.image} alt={item.name} /></Link>
              <div className="cart-item-main">
                <span>{item.brand}</span><Link to={`/product/${item._id}`}>{item.name}</Link>
                <small>{item.stock < 10 ? `Only ${item.stock} left` : "In stock"}</small>
                <div className="quantity compact"><button onClick={() => updateQuantity(item._id, item.quantity - 1)}><Minus /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item._id, item.quantity + 1)}><Plus /></button></div>
              </div>
              <div className="cart-item-end"><strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong><button onClick={() => updateQuantity(item._id, 0)}><Trash2 size={17} /> Remove</button></div>
            </article>
          ))}
          <Link className="text-link" to="/shop">← Continue shopping</Link>
        </div>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div><span>Subtotal</span><strong>₹{cartSubtotal.toLocaleString("en-IN")}</strong></div>
          <div><span>Delivery</span><strong>{shipping ? `₹${shipping}` : "Free"}</strong></div>
          {shipping > 0 && <p>Add ₹{(999 - cartSubtotal).toLocaleString("en-IN")} more for free delivery.</p>}
          <div className="summary-total"><span>Total</span><strong>₹{(cartSubtotal + shipping).toLocaleString("en-IN")}</strong></div>
          <button className="button primary full" onClick={() => navigate(user ? "/checkout" : "/login", { state: { from: "/checkout" } })}>Checkout <ArrowRight size={17} /></button>
          <small>Secure checkout · Easy 7-day returns</small>
        </aside>
      </div>
    </div>
  );
}

