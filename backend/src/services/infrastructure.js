import amqp from "amqplib";
import { createClient } from "redis";

let redisClient;
let rabbitChannel;

export async function connectOptionalServices() {
  if (process.env.REDIS_URL) {
    try {
      redisClient = createClient({ url: process.env.REDIS_URL });
      redisClient.on("error", (error) => console.warn("Redis:", error.message));
      await redisClient.connect();
      console.log("Redis connected");
    } catch (error) {
      console.warn("Redis unavailable, continuing without cache:", error.message);
      redisClient = undefined;
    }
  }

  if (process.env.RABBITMQ_URL) {
    try {
      const connection = await amqp.connect(process.env.RABBITMQ_URL);
      rabbitChannel = await connection.createChannel();
      await rabbitChannel.assertExchange("shopnest.events", "topic", { durable: true });
      console.log("RabbitMQ connected");
    } catch (error) {
      console.warn("RabbitMQ unavailable, continuing without events:", error.message);
    }
  }
}

export async function cached(key, seconds, loader) {
  if (!redisClient) return loader();
  const hit = await redisClient.get(key);
  if (hit) return JSON.parse(hit);
  const value = await loader();
  await redisClient.setEx(key, seconds, JSON.stringify(value));
  return value;
}

export async function clearProductCache() {
  if (!redisClient) return;
  const keys = await redisClient.keys("products:*");
  if (keys.length) await redisClient.del(keys);
}

export function publishEvent(routingKey, payload) {
  if (!rabbitChannel) return;
  rabbitChannel.publish(
    "shopnest.events",
    routingKey,
    Buffer.from(JSON.stringify(payload)),
    { persistent: true }
  );
}

