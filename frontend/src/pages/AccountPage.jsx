import { Box, Heart, LayoutDashboard, LogOut, MapPin, Package, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

const statusSteps = ["placed", "confirmed", "packed", "shipped", "delivered"];

export function AccountPage() {
  const { user, orders, signOut, wishlist } = useStore();
  return (
    <div className="container page-space account-layout">
      <aside className="account-sidebar">
        <div className="account-person"><span>{user.name.charAt(0)}</span><div><strong>{user.name}</strong><small>{user.email}</small></div></div>
        <nav><a className="active" href="#orders"><Package /> Orders</a><Link to="/wishlist"><Heart /> Wishlist <b>{wishlist.length}</b></Link><a href="#profile"><UserRound /> Profile</a><a href="#address"><MapPin /> Addresses</a>{user.role === "admin" && <Link to="/admin"><LayoutDashboard /> Admin dashboard</Link>}<button onClick={signOut}><LogOut /> Sign out</button></nav>
      </aside>
      <div className="account-content" id="orders">
        <span className="eyebrow plain">Your account</span><h1>Orders</h1>
        <p className="account-intro">Follow current deliveries or look back at something you loved.</p>
        {orders.length ? orders.map((order) => {
          const active = statusSteps.indexOf(order.status);
          return (
            <article className="order-card" key={order._id}>
              <div className="order-head"><div><small>ORDER</small><strong>#{order._id}</strong></div><div><small>PLACED</small><strong>{new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</strong></div><div><small>TOTAL</small><strong>₹{order.total.toLocaleString("en-IN")}</strong></div><span className={`status ${order.status}`}>{order.status}</span></div>
              <div className="order-products">{order.items.map((item) => <div key={item._id || item.product}><img src={item.image} alt={item.name} /><div><strong>{item.name}</strong><span>Qty {item.quantity}</span></div></div>)}</div>
              {order.status !== "delivered" && order.status !== "cancelled" && <div className="order-timeline">{statusSteps.map((step, index) => <div className={index <= active ? "done" : ""} key={step}><i></i><span>{step}</span></div>)}</div>}
            </article>
          );
        }) : <div className="empty-state"><Box /><h2>No orders yet</h2><Link className="button primary" to="/shop">Start shopping</Link></div>}
      </div>
    </div>
  );
}

