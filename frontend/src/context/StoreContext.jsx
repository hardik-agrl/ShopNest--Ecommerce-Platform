import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { demoOrders, initialProducts } from "../data/products";
import { api } from "../services/api";

const StoreContext = createContext(null);
const demoMode = import.meta.env.VITE_DEMO_MODE !== "false";

function load(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState(() => load("shopnest-cart", []));
  const [wishlist, setWishlist] = useState(() => load("shopnest-wishlist", []));
  const [user, setUser] = useState(() => load("shopnest-user", null));
  const [orders, setOrders] = useState(() => load("shopnest-orders", demoOrders));
  const [toast, setToast] = useState("");

  useEffect(() => localStorage.setItem("shopnest-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("shopnest-wishlist", JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem("shopnest-orders", JSON.stringify(orders)), [orders]);
  useEffect(() => {
    if (user) localStorage.setItem("shopnest-user", JSON.stringify(user));
    else localStorage.removeItem("shopnest-user");
  }, [user]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (demoMode) return;
    api("/products?limit=50")
      .then((data) => setProducts(data.products))
      .catch(() => setToast("API is offline. Showing demo products."));
  }, []);

  function addToCart(product, quantity = 1) {
    setCart((current) => {
      const existing = current.find((item) => item._id === product._id);
      if (existing) {
        return current.map((item) =>
          item._id === product._id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock, 10) }
            : item
        );
      }
      return [...current, { ...product, quantity: Math.min(quantity, product.stock, 10) }];
    });
    setToast(`${product.name} added to your bag`);
  }

  function updateQuantity(id, quantity) {
    setCart((current) =>
      quantity <= 0
        ? current.filter((item) => item._id !== id)
        : current.map((item) =>
            item._id === id ? { ...item, quantity: Math.min(quantity, item.stock, 10) } : item
          )
    );
  }

  function toggleWishlist(product) {
    const exists = wishlist.some((item) => item._id === product._id);
    setWishlist((current) =>
      exists ? current.filter((item) => item._id !== product._id) : [...current, product]
    );
    setToast(exists ? "Removed from wishlist" : "Saved to your wishlist");
  }

  async function signIn(email, password) {
    if (demoMode) {
      if (!password) throw new Error("Please enter your password.");
      const isAdmin = email.toLowerCase() === "admin@shopnest.dev";
      const account = {
        id: isAdmin ? "admin-demo" : "user-demo",
        name: isAdmin ? "ShopNest Admin" : "Student User",
        email,
        role: isAdmin ? "admin" : "user"
      };
      setUser(account);
      return account;
    }
    const result = await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
    localStorage.setItem("shopnest-token", result.token);
    setUser(result.user);
    return result.user;
  }

  async function register(name, email, password) {
    if (demoMode) {
      const account = { id: `demo-${Date.now()}`, name, email, role: "user" };
      setUser(account);
      return account;
    }
    const result = await api("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password })
    });
    localStorage.setItem("shopnest-token", result.token);
    setUser(result.user);
    return result.user;
  }

  function signOut() {
    localStorage.removeItem("shopnest-token");
    setUser(null);
    setToast("You have been signed out");
  }

  async function placeOrder(shippingAddress, paymentMethod) {
    if (!demoMode) {
      const order = await api("/orders", {
        method: "POST",
        body: JSON.stringify({ shippingAddress, paymentMethod })
      });
      setOrders((current) => [order, ...current]);
      setCart([]);
      return order;
    }
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = {
      _id: `SN${Math.floor(10000 + Math.random() * 89999)}`,
      createdAt: new Date().toISOString(),
      status: "placed",
      total: subtotal >= 999 ? subtotal : subtotal + 79,
      items: cart,
      shippingAddress,
      paymentMethod
    };
    setOrders((current) => [order, ...current]);
    setProducts((current) =>
      current.map((product) => {
        const item = cart.find((entry) => entry._id === product._id);
        return item ? { ...product, stock: product.stock - item.quantity } : product;
      })
    );
    setCart([]);
    return order;
  }

  function saveProduct(product) {
    if (product._id) {
      setProducts((current) =>
        current.map((item) => (item._id === product._id ? product : item))
      );
    } else {
      setProducts((current) => [
        { ...product, _id: `p${Date.now()}`, rating: 0, reviewCount: 0 },
        ...current
      ]);
    }
    setToast("Product saved");
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const value = useMemo(
    () => ({
      products, cart, wishlist, user, orders, toast, cartCount, cartSubtotal,
      addToCart, updateQuantity, toggleWishlist, signIn, register, signOut,
      placeOrder, saveProduct, setToast
    }),
    [products, cart, wishlist, user, orders, toast, cartCount, cartSubtotal]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  return useContext(StoreContext);
}

