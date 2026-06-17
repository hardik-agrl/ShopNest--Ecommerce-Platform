import "dotenv/config";
import http from "http";
import { Server } from "socket.io";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";
import { connectOptionalServices } from "./services/infrastructure.js";

const port = process.env.PORT || 5000;
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || "http://localhost:5173" }
});

io.on("connection", (socket) => {
  socket.on("join:user", (userId) => socket.join(`user:${userId}`));
  socket.on("join:admins", () => socket.join("admins"));
});
app.set("io", io);

try {
  await connectDatabase();
  await connectOptionalServices();
  server.listen(port, () => console.log(`ShopNest API running on port ${port}`));
} catch (error) {
  console.error("Server failed to start:", error.message);
  process.exit(1);
}

