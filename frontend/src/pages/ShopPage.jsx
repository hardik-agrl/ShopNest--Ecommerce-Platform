import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { useStore } from "../context/StoreContext";

export function ShopPage() {
  const { products } = useStore();
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const category = params.get("category") || "All";
  const search = params.get("search") || "";
  const sort = params.get("sort") || "featured";
  const categories = ["All", ...new Set(products.map((item) => item.category))];

  const visible = useMemo(() => {
    const list = products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const words = `${product.name} ${product.description} ${product.brand}`.toLowerCase();
      return matchesCategory && words.includes(search.toLowerCase());
    });
    return [...list].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return Number(b.featured) - Number(a.featured);
    });
  }, [products, category, search, sort]);

  function update(key, value) {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next);
  }

  return (
    <div className="container page-space">
      <div className="shop-heading">
        <div><h1>Shop All Products</h1></div>
        <p>Showing {visible.length} products</p>
      </div>
      <div className="mobile-filter-row">
        <button className="button secondary" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={17} /> Filters</button>
      </div>
      <div className={`shop-toolbar ${filtersOpen ? "open" : ""}`}>
        <div className="category-pills">
          {categories.map((item) => (
            <button key={item} className={item === category ? "active" : ""} onClick={() => update("category", item === "All" ? "" : item)}>{item}</button>
          ))}
        </div>
        <div className="shop-controls">
          <label className="small-search"><Search size={16} /><input value={search} onChange={(e) => update("search", e.target.value)} placeholder="Search" /></label>
          <select value={sort} onChange={(e) => update("sort", e.target.value)}>
            <option value="featured">Featured</option>
            <option value="rating">Top rated</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
          </select>
        </div>
      </div>
      {visible.length ? (
        <div className="product-grid shop-grid">{visible.map((product) => <ProductCard key={product._id} product={product} />)}</div>
      ) : (
        <div className="empty-state"><h2>No matches yet</h2><p>Try a different search or category.</p><button className="button primary" onClick={() => setParams({})}>Clear filters</button></div>
      )}
    </div>
  );
}

