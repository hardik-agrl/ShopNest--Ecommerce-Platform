import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import { publishEvent } from "../services/infrastructure.js";
import { writeAudit } from "../services/audit.js";

export async function createOrder(req, res) {
  const session = await mongoose.startSession();
  try {
    let newOrder;
    await session.withTransaction(async () => {
      const user = await User.findById(req.user._id).populate("cart.product").session(session);
      if (!user.cart.length) throw Object.assign(new Error("Your cart is empty."), { status: 400 });

      for (const item of user.cart) {
        const updated = await Product.findOneAndUpdate(
          { _id: item.product._id, stock: { $gte: item.quantity } },
          { $inc: { stock: -item.quantity } },
          { new: true, session }
        );
        if (!updated) {
          throw Object.assign(new Error(`${item.product.name} does not have enough stock.`), {
            status: 409
          });
        }
      }

      const subtotal = user.cart.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      const shipping = subtotal >= 999 ? 0 : 79;
      [newOrder] = await Order.create(
        [
          {
            user: user._id,
            items: user.cart.map((item) => ({
              product: item.product._id,
              name: item.product.name,
              image: item.product.image,
              price: item.product.price,
              quantity: item.quantity
            })),
            shippingAddress: req.body.shippingAddress,
            paymentMethod: req.body.paymentMethod,
            subtotal,
            shipping,
            total: subtotal + shipping
          }
        ],
        { session }
      );
      user.cart = [];
      await user.save({ session });
    });

    publishEvent("order.created", { orderId: newOrder._id, userId: req.user._id });
    req.app.get("io").to("admins").emit("order:new", newOrder);
    res.status(201).json(newOrder);
  } finally {
    await session.endSession();
  }
}

export async function myOrders(req, res) {
  res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }));
}

export async function listOrders(req, res) {
  res.json(await Order.find().populate("user", "name email").sort({ createdAt: -1 }));
}

export async function updateOrderStatus(req, res) {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true }
  );
  if (!order) return res.status(404).json({ message: "Order not found." });
  await writeAudit(req, "UPDATE_ORDER_STATUS", "Order", order._id, {
    status: req.body.status
  });
  req.app.get("io").to(`user:${order.user}`).emit("order:updated", order);
  res.json(order);
}

