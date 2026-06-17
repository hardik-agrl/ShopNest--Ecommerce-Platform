import { ArrowRight, RefreshCcw, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { useStore } from "../context/StoreContext";

export function HomePage() {
  const { products } = useStore();
  const featured = products.filter((item) => item.featured).slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>Everyday things, <br /><em>picked well.</em></h1>
            <p>Useful, well-made products for your desk, your home, and all the small moments in between.</p>
            <div className="hero-actions">
              <Link className="button primary" to="/shop">Shop the collection <ArrowRight size={17} /></Link>
              <Link className="text-link" to="/about">Why ShopNest?</Link>
            </div>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1100&q=85" alt="Orange everyday sneakers" />
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <div><Truck /><span><strong>Free delivery</strong>Above ₹999</span></div>
          <div><RefreshCcw /><span><strong>Easy returns</strong>Within 7 days</span></div>
          <div><ShieldCheck /><span><strong>Secure payments</strong>100% protected</span></div>
          <div><Sparkles /><span><strong>Curated picks</strong>Quality over clutter</span></div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div><h2>Current Favorites</h2></div>
          <Link className="text-link" to="/shop">See everything <ArrowRight size={16} /></Link>
        </div>
        <div className="product-grid">{featured.map((product) => <ProductCard key={product._id} product={product} />)}</div>
      </section>

      <section className="container category-feature">
        <div className="category-card category-a">
          <img src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1000&q=80" alt="Calm home workspace" />
          <div><h3>Workspace Refresh</h3><Link to="/shop?category=Workspace">Shop workspace <ArrowRight size={16} /></Link></div>
        </div>
        <div className="category-card category-b">
          <img src="https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&w=1000&q=80" alt="Headphones and audio" />
          <div><h3>Audio Essentials</h3><Link to="/shop?category=Audio">Shop audio <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="story-banner">
        <div className="container story-grid">
          <div className="story-photo">
            <img src="https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=1000&q=80" alt="Thoughtful workspace" />
          </div>
          <div className="story-copy">
            <h2>Less stuff. Better choices.</h2>
            <p>Online shopping can feel like too much. We built ShopNest as a smaller, calmer place where every product earns its spot.</p>
            <Link className="text-link" to="/about">Read our story <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

