import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { env } from "../config/env.js";

const checkoutSchema = z.object({
  shippingName: z.string().min(2).max(100),
  shippingEmail: z.string().email(),
  shippingPhone: z.string().min(6).max(30),
  shippingAddress: z.string().min(3).max(200),
  shippingCity: z.string().min(2).max(80),
  shippingCountry: z.string().min(2).max(80)
});

export async function createPendingOrder(req: Request, res: Response) {
  const data = checkoutSchema.parse(req.body);

  const cart = await prisma.cart.findUnique({
    where: { userId: req.user!.id },
    include: { items: { include: { product: true } } }
  });

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: "Your cart is empty." });
  }

  for (const item of cart.items) {
    if (item.quantity > item.product.stock) {
      return res.status(400).json({
        message: `Not enough stock for ${item.product.name}.`
      });
    }
  }

  const subtotal = cart.items.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0
  );

  const shippingCost = subtotal >= 1000 ? 0 : 75;
  const total = subtotal + shippingCost;

  const order = await prisma.order.create({
    data: {
      userId: req.user!.id,
      subtotal,
      shippingCost,
      total,
      currency: env.STRIPE_CURRENCY,
      ...data,
      items: {
        create: cart.items.map((item) => ({
          productId: item.productId,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity
        }))
      },
      payment: {
        create: {
          amount: total,
          currency: env.STRIPE_CURRENCY,
          status: "PENDING"
        }
      }
    },
    include: { items: true, payment: true }
  });

  res.status(201).json({ order });
}

export async function getMyOrders(req: Request, res: Response) {
  const orders = await prisma.order.findMany({
    where: { userId: req.user!.id },
    include: { items: true, payment: true },
    orderBy: { createdAt: "desc" }
  });

  res.json({ orders });
}

export async function getMyOrder(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "Invalid order id." });
  }

  const order = await prisma.order.findFirst({
    where: { id, userId: req.user!.id },
    include: { items: true, payment: true }
  });

  if (!order) return res.status(404).json({ message: "Order not found." });

  res.json({ order });
}
