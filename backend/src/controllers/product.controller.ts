import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";

const querySchema = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
  featured: z.coerce.boolean().optional()
});

export async function getProducts(req: Request, res: Response) {
  const { category, search, featured } = querySchema.parse(req.query);

  const products = await prisma.product.findMany({
    where: {
      ...(category ? { category } : {}),
      ...(featured !== undefined ? { featured } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { description: { contains: search, mode: "insensitive" } }
            ]
          }
        : {})
    },
    orderBy: { createdAt: "desc" }
  });

  res.json({ products });
}

export async function getProduct(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "Invalid product id." });
  }

  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  res.json({ product });
}