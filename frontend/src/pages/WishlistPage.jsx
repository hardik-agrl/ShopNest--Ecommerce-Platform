import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { useStore } from "../context/StoreContext";

export function WishlistPage() {
  const { wishlist } = useStore();
  return (
    <div className="container page-space">
      <div className="page-title"><span className="eyebrow plain">Saved for later</span><h1>Your wishlist</h1></div>
      {wishlist.length ? <div className="product-grid">{wishlist.map((item) => <ProductCard key={item._id} product={item} />)}</div> : <div className="empty-state"><Heart size={38} /><h2>Nothing saved yet</h2><p>Tap the heart on anything you would like to come back to.</p><Link className="button primary" to="/shop">Explore products</Link></div>}
    </div>
  );
}

