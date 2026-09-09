import { Router } from "express";
import {
  createPendingOrder,
  getMyOrder,
  getMyOrders
} from "../controllers/order.controller.js";
import { auth } from "../middleware/auth.js";

const router = Router();

router.use(auth);
router.post("/", createPendingOrder);
router.get("/", getMyOrders);
router.get("/:id", getMyOrder);

export default router;