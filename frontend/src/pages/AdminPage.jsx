import { Box, DollarSign, Edit3, Package, Plus, Search, ShoppingCart, TrendingUp, Users, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useStore } from "../context/StoreContext";

const emptyProduct = { name: "", brand: "", category: "Lifestyle", price: 0, comparePrice: 0, stock: 0, description: "", image: "", featured: false };

export function AdminPage() {
  const { products, orders, saveProduct, user } = useStore();
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const visible = useMemo(() => products.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())), [products, search]);
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const lowStock = products.filter((item) => item.stock < 10).length;

  function submit(event) {
    event.preventDefault();
    saveProduct({ ...editing, price: Number(editing.price), comparePrice: Number(editing.comparePrice), stock: Number(editing.stock) });
    setEditing(null);
  }

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-top">
          <div>
            <h1>Admin Panel</h1>
            <p>Welcome back, {user.name.split(" ")[0]}. Here is what is happening with your store today.</p>
          </div>
          <button className="button primary" onClick={() => setEditing(emptyProduct)}><Plus size={16} /> Add Product</button>
        </div>
        <div className="metric-grid">
          <article><span><DollarSign /></span><div><small>Total revenue</small><strong>₹{revenue.toLocaleString("en-IN")}</strong><em><TrendingUp /> 12.4% this month</em></div></article>
          <article><span><ShoppingCart /></span><div><small>Total orders</small><strong>{orders.length}</strong><em>Across demo customers</em></div></article>
          <article><span><Box /></span><div><small>Products</small><strong>{products.length}</strong><em>{lowStock} need attention</em></div></article>
          <article><span><Users /></span><div><small>Customers</small><strong>148</strong><em><TrendingUp /> 8 new this week</em></div></article>
        </div>
        <section className="admin-panel">
          <div className="admin-panel-head"><div><h2>Inventory</h2><p>Update products and keep an eye on stock.</p></div><label className="small-search"><Search /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products" /></label></div>
          <div className="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th></th></tr></thead><tbody>{visible.map((product) => <tr key={product._id}><td><div className="table-product"><img src={product.image} alt="" /><div><strong>{product.name}</strong><span>{product.brand}</span></div></div></td><td>{product.category}</td><td>₹{product.price.toLocaleString("en-IN")}</td><td>{product.stock}</td><td><span className={`inventory-status ${product.stock < 10 ? "low" : ""}`}>{product.stock < 10 ? "Low stock" : "Active"}</span></td><td><button className="icon-button" onClick={() => setEditing({ ...product })}><Edit3 /></button></td></tr>)}</tbody></table></div>
        </section>
      </div>
      {editing && <div className="modal-backdrop"><form className="product-modal" onSubmit={submit}><div className="modal-head"><div><h2>{editing._id ? "Edit Product" : "Add Product"}</h2></div><button type="button" className="icon-button" onClick={() => setEditing(null)}><X /></button></div><div className="form-grid"><label className="wide">Product name<input required value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></label><label>Brand<input required value={editing.brand} onChange={(e) => setEditing({ ...editing, brand: e.target.value })} /></label><label>Category<select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}><option>Audio</option><option>Home</option><option>Lifestyle</option><option>Wearables</option><option>Workspace</option></select></label><label>Price<input required type="number" min="0" value={editing.price} onChange={(e) => setEditing({ ...editing, price: e.target.value })} /></label><label>Compare price<input type="number" min="0" value={editing.comparePrice} onChange={(e) => setEditing({ ...editing, comparePrice: e.target.value })} /></label><label>Stock<input required type="number" min="0" value={editing.stock} onChange={(e) => setEditing({ ...editing, stock: e.target.value })} /></label><label className="wide">Image URL<input required value={editing.image} onChange={(e) => setEditing({ ...editing, image: e.target.value })} /></label><label className="wide">Description<textarea required rows="4" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></label></div><div className="modal-actions"><button type="button" className="button secondary" onClick={() => setEditing(null)}>Cancel</button><button className="button primary"><Package /> Save product</button></div></form></div>}
    </div>
  );
}

