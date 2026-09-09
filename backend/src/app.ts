import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import orderRoutes from "./routes/order.routes.js";
import stripeRoutes, { stripeWebhook } from "./routes/stripe.routes.js";
import { errorHandler, notFound } from "./middleware/error.js";
import { env } from "./config/env.js";

export const app = express();

app.use(helmet());
app.use(cors({
  origin: env.FRONTEND_URL,
  credentials: false
}));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "ELARA Essence API"
  });
});

/*
  IMPORTANT:
  Stripe webhook must receive the raw request body.
  It must be registered BEFORE express.json().
*/
app.post(
  "/api/stripe/webhook",
  express.raw({ type: "application/json" }),
  stripeWebhook
);

app.use(express.json({ limit: "1mb" }));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/stripe", stripeRoutes);

app.use(notFound);
app.use(errorHandler);