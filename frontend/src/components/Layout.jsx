import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export function Layout({ children }) {
  const { cartCount, wishlist, user, signOut, toast } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function submitSearch(event) {
    event.preventDefault();
    navigate(`/shop?search=${encodeURIComponent(search)}`);
    setMenuOpen(false);
  }

  return (
    <div className="site-shell">
      <div className="announcement">
        Free delivery above ₹999 | 7-day easy returns
      </div>
      <header className="header">
        <div className="container header-row">
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={21} />
          </button>
          <Link className="logo" to="/">
            Shop<span>Nest</span>
          </Link>
          <nav className="desktop-nav">
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/shop?category=Audio">Audio</NavLink>
            <NavLink to="/shop?category=Home">Home</NavLink>
            <NavLink to="/about">Our story</NavLink>
          </nav>
          <form className="header-search" onSubmit={submitSearch}>
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search for something..."
              aria-label="Search products"
            />
          </form>
          <div className="header-actions">
            <Link className="icon-button desktop-only" to={user ? "/account" : "/login"} aria-label="Account">
              <UserRound size={20} />
            </Link>
            <Link className="icon-button count-wrap desktop-only" to="/wishlist" aria-label="Wishlist">
              <Heart size={20} />
              {wishlist.length > 0 && <b>{wishlist.length}</b>}
            </Link>
            <Link className="icon-button count-wrap" to="/cart" aria-label="Shopping bag">
              <ShoppingBag size={20} />
              {cartCount > 0 && <b>{cartCount}</b>}
            </Link>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setMenuOpen(false)}>
          <aside className="mobile-drawer" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-head">
              <span className="logo">Shop<span>Nest</span></span>
              <button className="icon-button" onClick={() => setMenuOpen(false)}><X /></button>
            </div>
            <form className="drawer-search" onSubmit={submitSearch}>
              <Search size={18} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products" />
            </form>
            <NavLink to="/shop" onClick={() => setMenuOpen(false)}>All products</NavLink>
            <NavLink to="/shop?category=Audio" onClick={() => setMenuOpen(false)}>Audio</NavLink>
            <NavLink to="/shop?category=Home" onClick={() => setMenuOpen(false)}>Home</NavLink>
            <NavLink to="/wishlist" onClick={() => setMenuOpen(false)}>Wishlist</NavLink>
            <NavLink to={user ? "/account" : "/login"} onClick={() => setMenuOpen(false)}>
              {user ? "My account" : "Sign in"}
            </NavLink>
            {user && <button className="text-button" onClick={() => { signOut(); setMenuOpen(false); }}>Sign out</button>}
          </aside>
        </div>
      )}

      <main>{children}</main>
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <span className="logo logo-light">Shop<span>Nest</span></span>
            <p>Useful, good-looking things for everyday life. Picked thoughtfully and priced honestly.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link to="/shop">All products</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/account">Your orders</Link>
          </div>
          <div>
            <h4>Help</h4>
            <a href="mailto:hello@shopnest.dev">Contact us</a>
            <Link to="/about">About ShopNest</Link>
            <span>Returns & delivery</span>
          </div>
          <div>
            <h4>Stay in the loop</h4>
            <p>Occasional product drops. No noisy emails.</p>
            <form className="newsletter" onSubmit={(event) => event.preventDefault()}>
              <input type="email" placeholder="you@example.com" />
              <button>Join</button>
            </form>
          </div>
        </div>
        <div className="container footer-bottom">© 2026 ShopNest. Built as a MERN portfolio project.</div>
      </footer>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

