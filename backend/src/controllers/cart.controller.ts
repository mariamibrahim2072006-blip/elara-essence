import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";

const itemSchema = z.object({
  productId: z.number().int().positive(),
  quantity: z.number().int().min(1).max(99),
});

/**
 * Get or create user's cart.
 */
async function getOrCreateCart(userId: number) {
  return prisma.cart.upsert({
    where: {
      userId,
    },
    create: {
      userId,
    },
    update: {},
  });
}

/**
 * Get cart with ONLY the product fields
 * actually needed by the frontend.
 */
async function getCartWithItems(cartId: number) {
  return prisma.cart.findUnique({
    where: {
      id: cartId,
    },
    include: {
      items: {
        include: {
          product: {
            select: {
              id: true,
              name: true,
              price: true,
              image: true,
            },
          },
        },
      },
    },
  });
}

/**
 * GET /api/cart
 */
export async function getCart(
  req: Request,
  res: Response
) {
  try {
    const cart = await getOrCreateCart(req.user!.id);

    const cartWithItems = await getCartWithItems(cart.id);

    return res.json({
      cart: cartWithItems,
    });
  } catch (error) {
    console.error("Get cart error:", error);

    return res.status(500).json({
      message: "Unable to load cart.",
    });
  }
}

/**
 * POST /api/cart/items
 */
export async function addToCart(
  req: Request,
  res: Response
) {
  try {
    const data = itemSchema.parse(req.body);

    /**
     * Product and cart are independent,
     * so fetch them in parallel.
     */
    const [product, cart] = await Promise.all([
      prisma.product.findUnique({
        where: {
          id: data.productId,
        },
        select: {
          id: true,
          stock: true,
        },
      }),

      getOrCreateCart(req.user!.id),
    ]);

    if (!product) {
      return res.status(404).json({
        message: "Product not found.",
      });
    }

    if (product.stock < data.quantity) {
      return res.status(400).json({
        message: "Not enough stock.",
      });
    }

    /**
     * Check existing quantity so we don't allow
     * the cart quantity to exceed available stock.
     */
    const existing = await prisma.cartItem.findUnique({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId: data.productId,
        },
      },
      select: {
        quantity: true,
      },
    });

    const newQuantity =
      (existing?.quantity ?? 0) + data.quantity;

    if (newQuantity > product.stock) {
      return res.status(400).json({
        message: "Not enough stock.",
      });
    }

    /**
     * Create or update cart item.
     */
    await prisma.cartItem.upsert({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId: data.productId,
        },
      },
      create: {
        cartId: cart.id,
        productId: data.productId,
        quantity: data.quantity,
      },
      update: {
        quantity: newQuantity,
      },
    });

    /**
     * Return only the data needed by Cart / Checkout.
     */
    const updatedCart = await getCartWithItems(cart.id);

    return res.json({
      cart: updatedCart,
    });
  } catch (error) {
    console.error("Add to cart error:", error);

    if (error instanceof z.ZodError) {
      return res.status(400).json({
        message: "Invalid cart data.",
      });
    }

    return res.status(500).json({
      message: "Unable to add item to cart.",
    });
  }
}

/**
 * PATCH /api/cart/items/:productId
 */
export async function updateCartItem(
  req: Request,
  res: Response
) {
  try {
    const productId = Number(req.params.productId);

    if (
      !Number.isInteger(productId) ||
      productId <= 0
    ) {
      return res.status(400).json({
        message: "Invalid product ID.",
      });
    }

    const { quantity } = z
      .object({
        quantity: z
          .number()
          .int()
          .min(1)
          .max(99),
      })
      .parse(req.body);

    const [cart, product] = await Promise.all([
      getOrCreateCart(req.user!.id),

      prisma.product.findUnique({
        where: {
          id: productId,
        },
        select: {
          id: true,
          stock: true,
        },
      }),
    ]);

    if (!product) {
      return res.status(404).json({
        message: "Product not found.",
      });
    }

    if (quantity > product.stock) {
      return res.status(400).json({
        message: "Not enough stock.",
      });
    }

    await prisma.cartItem.update({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId,
        },
      },
      data: {
        quantity,
      },
    });

    const updatedCart = await getCartWithItems(cart.id);

    return res.json({
      cart: updatedCart,
    });
  } catch (error) {
    console.error(
      "Update cart item error:",
      error
    );

    if (error instanceof z.ZodError) {
      return res.status(400).json({
        message: "Invalid cart data.",
      });
    }

    return res.status(500).json({
      message: "Unable to update cart item.",
    });
  }
}

/**
 * DELETE /api/cart/items/:productId
 */
export async function removeFromCart(
  req: Request,
  res: Response
) {
  try {
    const productId = Number(req.params.productId);

    if (
      !Number.isInteger(productId) ||
      productId <= 0
    ) {
      return res.status(400).json({
        message: "Invalid product ID.",
      });
    }

    const cart = await getOrCreateCart(req.user!.id);

    await prisma.cartItem.deleteMany({
      where: {
        cartId: cart.id,
        productId,
      },
    });

    const updatedCart = await getCartWithItems(cart.id);

    return res.json({
      cart: updatedCart,
    });
  } catch (error) {
    console.error(
      "Remove cart item error:",
      error
    );

    return res.status(500).json({
      message: "Unable to remove item from cart.",
    });
  }
}

/**
 * DELETE /api/cart
 */
export async function clearCart(
  req: Request,
  res: Response
) {
  try {
    const cart = await getOrCreateCart(
      req.user!.id
    );

    await prisma.cartItem.deleteMany({
      where: {
        cartId: cart.id,
      },
    });

    return res.json({
      cart: {
        ...cart,
        items: [],
      },
    });
  } catch (error) {
    console.error(
      "Clear cart error:",
      error
    );

    return res.status(500).json({
      message: "Unable to clear cart.",
    });
  }
}