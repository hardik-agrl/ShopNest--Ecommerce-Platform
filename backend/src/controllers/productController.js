import Product from "../models/Product.js";
import { cached, clearProductCache } from "../services/infrastructure.js";
import { writeAudit } from "../services/audit.js";

export async function listProducts(req, res) {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 12, 1), 50);
  const filter = {};
  if (req.query.category && req.query.category !== "All") filter.category = req.query.category;
  if (req.query.search) filter.$text = { $search: req.query.search };
  if (req.query.featured === "true") filter.featured = true;
  if (req.query.minPrice || req.query.maxPrice) {
    filter.price = {};
    if (req.query.minPrice) filter.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) filter.price.$lte = Number(req.query.maxPrice);
  }
  const sorts = {
    newest: { createdAt: -1 },
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    rating: { rating: -1 }
  };
  const sort = sorts[req.query.sort] || sorts.newest;
  const cacheKey = `products:${JSON.stringify(req.query)}`;

  const result = await cached(cacheKey, 60, async () => {
    const [products, total] = await Promise.all([
      Product.find(filter).sort(sort).skip((page - 1) * limit).limit(limit).lean(),
      Product.countDocuments(filter)
    ]);
    return { products, page, pages: Math.ceil(total / limit), total };
  });
  res.json(result);
}

export async function getProduct(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found." });
  res.json(product);
}

export async function createProduct(req, res) {
  const product = await Product.create(req.body);
  await clearProductCache();
  await writeAudit(req, "CREATE_PRODUCT", "Product", product._id);
  req.app.get("io").emit("inventory:changed", product);
  res.status(201).json(product);
}

export async function updateProduct(req, res) {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  if (!product) return res.status(404).json({ message: "Product not found." });
  await clearProductCache();
  await writeAudit(req, "UPDATE_PRODUCT", "Product", product._id, req.body);
  req.app.get("io").emit("inventory:changed", product);
  res.json(product);
}

export async function deleteProduct(req, res) {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found." });
  await clearProductCache();
  await writeAudit(req, "DELETE_PRODUCT", "Product", product._id);
  res.json({ message: "Product deleted." });
}

export async function addReview(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found." });
  if (product.reviews.some((review) => review.user.equals(req.user._id))) {
    return res.status(409).json({ message: "You have already reviewed this product." });
  }
  product.reviews.push({
    user: req.user._id,
    name: req.user.name,
    rating: req.body.rating,
    comment: req.body.comment
  });
  product.reviewCount = product.reviews.length;
  product.rating =
    product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviewCount;
  await product.save();
  await clearProductCache();
  res.status(201).json(product);
}

