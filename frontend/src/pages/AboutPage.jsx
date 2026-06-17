import { Heart, Leaf, SearchCheck } from "lucide-react";
import { Link } from "react-router-dom";

export function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero container">
        <h1>About ShopNest</h1>
        <p>ShopNest started as a student project with a simple question: what if an online store helped you choose, instead of making you scroll forever?</p>
      </section>
      <section className="about-photo">
        <img src="https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1800&q=85" alt="Bright collaborative studio" />
      </section>
      <section className="container values">
        <article>
          <SearchCheck />
          <h3>Curated Collection</h3>
          <p>A smaller catalogue means we can explain why each product belongs here.</p>
        </article>
        <article>
          <Heart />
          <h3>Made for Real Routines</h3>
          <p>We favour useful details, lasting materials and things that are pleasant to live with.</p>
        </article>
        <article>
          <Leaf />
          <h3>Eco-Friendly Choices</h3>
          <p>We use less packaging where we can and keep improving as the project grows.</p>
        </article>
      </section>
      <section className="about-cta">
        <div>
          <h2>Find your next everyday favourite.</h2>
          <Link className="button primary" to="/shop">Explore the collection</Link>
        </div>
      </section>
    </div>
  );
}

