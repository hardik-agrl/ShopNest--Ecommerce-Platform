import { ArrowRight, CheckCircle2, CreditCard, MapPin, PackageCheck } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export function CheckoutPage() {
  const { cart, cartSubtotal, placeOrder, user } = useStore();
  const [payment, setPayment] = useState("cod");
  const [placed, setPlaced] = useState(null);
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    fullName: user?.name || "",
    phone: "",
    line1: "",
    city: "",
    state: "",
    postalCode: ""
  });

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    try {
      setPlaced(await placeOrder(address, payment));
    } finally {
      setLoading(false);
    }
  }

  if (placed) {
    return (
      <div className="checkout-success">
        <div className="success-icon"><PackageCheck /></div>
        <span className="eyebrow plain">Order confirmed</span>
        <h1>Thank you, {user.name.split(" ")[0]}!</h1>
        <p>Your order <strong>#{placed._id}</strong> has been placed. We will let you know as it makes its way to you.</p>
        <div className="success-actions"><Link className="button primary" to="/account">Track your order</Link><Link className="button secondary" to="/shop">Keep browsing</Link></div>
      </div>
    );
  }

  if (!cart.length) return <div className="empty-page"><h1>Your bag is empty.</h1><Link to="/shop">Return to shop</Link></div>;
  const shipping = cartSubtotal >= 999 ? 0 : 79;

  return (
    <div className="container checkout-page page-space">
      <div className="page-title"><span className="eyebrow plain">Almost there</span><h1>Checkout</h1></div>
      <form className="checkout-layout" onSubmit={submit}>
        <div className="checkout-form">
          <section className="form-section">
            <div className="form-section-title"><span>1</span><div><h2>Delivery address</h2><p>Where should we send your order?</p></div></div>
            <div className="form-grid">
              <label className="wide">Full name<input required value={address.fullName} onChange={(e) => setAddress({ ...address, fullName: e.target.value })} /></label>
              <label>Phone number<input required pattern="[0-9]{10}" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} placeholder="10-digit number" /></label>
              <label>Postal code<input required value={address.postalCode} onChange={(e) => setAddress({ ...address, postalCode: e.target.value })} /></label>
              <label className="wide">Address<input required value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} placeholder="House number, street, area" /></label>
              <label>City<input required value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} /></label>
              <label>State<input required value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} /></label>
            </div>
          </section>
          <section className="form-section">
            <div className="form-section-title"><span>2</span><div><h2>Payment</h2><p>Choose how you would like to pay.</p></div></div>
            <div className="payment-options">
              <label className={payment === "cod" ? "selected" : ""}><input type="radio" name="payment" value="cod" checked={payment === "cod"} onChange={(e) => setPayment(e.target.value)} /><MapPin /><div><strong>Cash on delivery</strong><span>Pay when the order arrives</span></div><CheckCircle2 /></label>
              <label className={payment === "card" ? "selected" : ""}><input type="radio" name="payment" value="card" checked={payment === "card"} onChange={(e) => setPayment(e.target.value)} /><CreditCard /><div><strong>Card / UPI</strong><span>Demo payment, no charge made</span></div><CheckCircle2 /></label>
            </div>
          </section>
        </div>
        <aside className="order-summary checkout-summary">
          <h2>Your order</h2>
          <div className="checkout-items">{cart.map((item) => <div key={item._id}><span className="mini-image"><img src={item.image} alt="" /><i>{item.quantity}</i></span><p>{item.name}</p><strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong></div>)}</div>
          <div><span>Subtotal</span><strong>₹{cartSubtotal.toLocaleString("en-IN")}</strong></div>
          <div><span>Delivery</span><strong>{shipping ? `₹${shipping}` : "Free"}</strong></div>
          <div className="summary-total"><span>Total</span><strong>₹{(cartSubtotal + shipping).toLocaleString("en-IN")}</strong></div>
          <button disabled={loading} className="button primary full">{loading ? "Placing order..." : "Place order"} <ArrowRight size={17} /></button>
          <small>By ordering, you agree to the demo store terms.</small>
        </aside>
      </form>
    </div>
  );
}

