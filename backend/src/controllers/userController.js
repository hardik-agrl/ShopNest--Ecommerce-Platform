import User from "../models/User.js";

export async function updateCart(req, res) {
  const { productId, quantity } = req.body;
  const user = await User.findById(req.user._id);
  const item = user.cart.find((entry) => entry.product.equals(productId));
  if (quantity <= 0) user.cart = user.cart.filter((entry) => !entry.product.equals(productId));
  else if (item) item.quantity = Math.min(quantity, 10);
  else user.cart.push({ product: productId, quantity: Math.min(quantity || 1, 10) });
  await user.save();
  await user.populate("cart.product");
  res.json(user.cart);
}

export async function toggleWishlist(req, res) {
  const user = await User.findById(req.user._id);
  const exists = user.wishlist.some((id) => id.equals(req.params.productId));
  user.wishlist = exists
    ? user.wishlist.filter((id) => !id.equals(req.params.productId))
    : [...user.wishlist, req.params.productId];
  await user.save();
  await user.populate("wishlist");
  res.json(user.wishlist);
}

export async function addAddress(req, res) {
  const user = await User.findById(req.user._id);
  user.addresses.push(req.body);
  await user.save();
  res.status(201).json(user.addresses);
}

