import { Router } from "express";
import {
  createCheckoutSession,
  stripeWebhook
} from "../controllers/stripe.controller.js";
import { auth } from "../middleware/auth.js";

const router = Router();

router.post("/create-checkout-session", auth, createCheckoutSession);

export { stripeWebhook };
export default router;