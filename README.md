# ShopNest

ShopNest is a full-stack e-commerce portfolio project built with React, Node.js,
Express, and MongoDB. The frontend includes a demo mode, so the complete shopping
flow can be explored before connecting a database.

## Features

- JWT authentication and role-based access control
- Product search, category filters, sorting, and pagination
- Cart, wishlist, address management, checkout, and order history
- Product reviews and stock validation
- Admin dashboard for product and order management
- Audit logging, API rate limiting, Redis-ready caching
- Socket.io events for inventory and order updates
- RabbitMQ-ready order event publisher

## Quick start

```bash
npm install
npm run install:all
npm run dev
```

Demo accounts:

- User: `student@example.com` / `student123`
- Admin: `admin@shopnest.dev` / `admin123`

