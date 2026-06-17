import { Router } from "express";
import { login, profile, register } from "../controllers/authController.js";
import {
  addReview,
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct
} from "../controllers/productController.js";
import { addAddress, toggleWishlist, updateCart } from "../controllers/userController.js";
import {
  createOrder,
  listOrders,
  myOrders,
  updateOrderStatus
} from "../controllers/orderController.js";
import { allowRoles, protect } from "../middleware/auth.js";

const router = Router();

router.post("/auth/register", register);
router.post("/auth/login", login);
router.get("/auth/me", protect, profile);

router.get("/products", listProducts);
router.get("/products/:id", getProduct);
router.post("/products", protect, allowRoles("admin"), createProduct);
router.put("/products/:id", protect, allowRoles("admin"), updateProduct);
router.delete("/products/:id", protect, allowRoles("admin"), deleteProduct);
router.post("/products/:id/reviews", protect, addReview);

router.put("/users/cart", protect, updateCart);
router.put("/users/wishlist/:productId", protect, toggleWishlist);
router.post("/users/addresses", protect, addAddress);

router.post("/orders", protect, createOrder);
router.get("/orders/mine", protect, myOrders);
router.get("/orders", protect, allowRoles("admin"), listOrders);
router.patch("/orders/:id/status", protect, allowRoles("admin"), updateOrderStatus);

export default router;

