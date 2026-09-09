
import type { Request, Response } from "express";
import Stripe from "stripe";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { stripe } from "../lib/stripe.js";
import { env } from "../config/env.js";

const sessionSchema = z.object({
  orderId: z.number().int().positive(),
});

/**
 * ============================================================
 * CREATE STRIPE CHECKOUT SESSION
 * ============================================================
 */
export async function createCheckoutSession(
  req: Request,
  res: Response
) {
  try {
    const { orderId } = sessionSchema.parse(req.body);

    console.log("========================================");
    console.log("🛒 Creating Stripe Checkout Session");
    console.log("📦 Order ID:", orderId);
    console.log("👤 User ID:", req.user!.id);

    const order = await prisma.order.findFirst({
      where: {
        id: orderId,
        userId: req.user!.id,
      },
      include: {
        items: true,
        payment: true,
      },
    });

    if (!order) {
      console.error("❌ Order not found:", orderId);

      return res.status(404).json({
        message: "Order not found.",
      });
    }

    if (order.paymentStatus === "PAID") {
      return res.status(400).json({
        message: "Order is already paid.",
      });
    }

    if (!order.items.length) {
      return res.status(400).json({
        message: "Order has no items.",
      });
    }

    /**
     * --------------------------------------------------------
     * Create Stripe line items
     * --------------------------------------------------------
     */
    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] =
      order.items.map((item) => ({
        quantity: item.quantity,
        price_data: {
          currency: order.currency.toLowerCase(),
          product_data: {
            name: item.name,
          },
          unit_amount: Math.round(Number(item.price) * 100),
        },
      }));

    /**
     * --------------------------------------------------------
     * Add shipping
     * --------------------------------------------------------
     */
    if (Number(order.shippingCost) > 0) {
      lineItems.push({
        quantity: 1,
        price_data: {
          currency: order.currency.toLowerCase(),
          product_data: {
            name: "Shipping",
          },
          unit_amount: Math.round(
            Number(order.shippingCost) * 100
          ),
        },
      });
    }

    /**
     * --------------------------------------------------------
     * Create Stripe Checkout Session
     * --------------------------------------------------------
     */
    const session = await stripe.checkout.sessions.create({
      mode: "payment",

      payment_method_types: ["card"],

      line_items: lineItems,

      customer_email: order.shippingEmail,

      /**
       * Save orderId on Checkout Session
       */
      metadata: {
        orderId: String(order.id),
      },

      /**
       * Also save orderId on PaymentIntent.
       *
       * This allows payment_intent.succeeded
       * to identify the ELARA order.
       */
      payment_intent_data: {
        metadata: {
          orderId: String(order.id),
        },
      },

      success_url:
        `${env.FRONTEND_URL}/checkout/success` +
        `?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url:
        `${env.FRONTEND_URL}/checkout/cancel`,

      billing_address_collection: "auto",
    });

    console.log("✅ Stripe Checkout Session created");
    console.log("🔑 Session ID:", session.id);
    console.log("📦 Session metadata:", session.metadata);

    console.log(
      "💳 PaymentIntent metadata will contain orderId:",
      order.id
    );

    /**
     * --------------------------------------------------------
     * Save Stripe Session ID in database
     * --------------------------------------------------------
     */
    await prisma.order.update({
      where: {
        id: order.id,
      },
      data: {
        stripeSessionId: session.id,
      },
    });

    console.log("✅ Order updated with Stripe Session ID");
    console.log("========================================");

    return res.json({
      url: session.url,
      sessionId: session.id,
    });
  } catch (error) {
    console.error(
      "❌ Create Checkout Session error:",
      error
    );

    if (error instanceof z.ZodError) {
      return res.status(400).json({
        message: "Invalid orderId.",
      });
    }

    return res.status(500).json({
      message: "Failed to create checkout session.",
    });
  }
}

/**
 * ============================================================
 * MARK ORDER AS PAID
 * ============================================================
 */
async function markOrderAsPaid(
  orderId: number,
  paymentIntentId?: string,
  customerId?: string | null
) {
  console.log("========================================");
  console.log("💰 MARKING ORDER AS PAID");
  console.log("📦 Order ID:", orderId);
  console.log("💳 PaymentIntent:", paymentIntentId);

  const order = await prisma.order.findUnique({
    where: {
      id: orderId,
    },
    include: {
      items: true,
      payment: true,
    },
  });

  if (!order) {
    throw new Error(`Order ${orderId} not found.`);
  }

  /**
   * --------------------------------------------------------
   * Prevent duplicate processing
   * --------------------------------------------------------
   */
  if (order.paymentStatus === "PAID") {
    console.log(
      "ℹ️ Order already PAID. Nothing to do."
    );

    return;
  }

  /**
   * --------------------------------------------------------
   * Check stock
   * --------------------------------------------------------
   */
  for (const item of order.items) {
    const product = await prisma.product.findUnique({
      where: {
        id: item.productId,
      },
    });

    if (!product) {
      throw new Error(
        `Product ${item.productId} not found.`
      );
    }

    if (product.stock < item.quantity) {
      throw new Error(
        `Not enough stock for product ${product.name}.`
      );
    }
  }

  /**
   * --------------------------------------------------------
   * Update everything inside one transaction
   * --------------------------------------------------------
   */
  await prisma.$transaction(async (tx) => {
    /**
     * Decrease stock
     */
    for (const item of order.items) {
      await tx.product.update({
        where: {
          id: item.productId,
        },
        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      });
    }

    /**
     * Update order
     */
    await tx.order.update({
      where: {
        id: order.id,
      },
      data: {
        paymentStatus: "PAID",
        status: "PAID",
      },
    });

    /**
     * Update payment
     */
    if (order.payment) {
      await tx.payment.update({
        where: {
          id: order.payment.id,
        },
        data: {
          status: "PAID",

          stripePaymentId:
            paymentIntentId ??
            order.payment.stripePaymentId,

          stripeCustomerId:
            customerId ??
            order.payment.stripeCustomerId,
        },
      });
    }

    /**
     * Remove user's cart after successful payment
     */
    await tx.cartItem.deleteMany({
      where: {
        cart: {
          userId: order.userId,
        },
      },
    });
  });

  console.log("========================================");
  console.log("🎉 ORDER SUCCESSFULLY MARKED AS PAID");
  console.log("📦 Order ID:", orderId);
  console.log("========================================");
}

/**
 * ============================================================
 * STRIPE WEBHOOK
 * ============================================================
 */
export async function stripeWebhook(
  req: Request,
  res: Response
) {
  console.log("");
  console.log("================================================");
  console.log("============== STRIPE WEBHOOK ==================");
  console.log("================================================");

  /**
   * --------------------------------------------------------
   * Get Stripe signature
   * --------------------------------------------------------
   */
  const signature = req.headers["stripe-signature"];

  if (!signature) {
    console.error(
      "❌ Missing stripe-signature header"
    );

    return res.status(400).send(
      "Missing stripe-signature header"
    );
  }

  /**
   * --------------------------------------------------------
   * Get webhook secret
   *
   * TypeScript was complaining here because
   * env.STRIPE_WEBHOOK_SECRET can be undefined.
   *
   * We explicitly check it before using it.
   * --------------------------------------------------------
   */
  const webhookSecret =
    env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error(
      "❌ STRIPE_WEBHOOK_SECRET is missing from .env"
    );

    return res.status(500).send(
      "Stripe webhook secret is not configured."
    );
  }

  let event: Stripe.Event;

  /**
   * --------------------------------------------------------
   * Verify Stripe webhook signature
   * --------------------------------------------------------
   */
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      webhookSecret
    );
  } catch (error) {
    console.error(
      "❌ Webhook signature verification failed:",
      error
    );

    return res.status(400).send(
      "Webhook signature verification failed."
    );
  }

  console.log("✅ Webhook signature verified");
  console.log("📌 Event type:", event.type);
  console.log("🆔 Event ID:", event.id);

  /**
   * ========================================================
   * CHECKOUT SESSION COMPLETED
   * ========================================================
   */
  if (
    event.type === "checkout.session.completed" ||
    event.type ===
    "checkout.session.async_payment_succeeded"
  ) {
    const session =
      event.data.object as Stripe.Checkout.Session;

    console.log("");
    console.log("🛒 CHECKOUT SESSION EVENT");
    console.log("🔑 Session ID:", session.id);

    console.log(
      "💳 Payment Status:",
      session.payment_status
    );

    console.log(
      "📦 Session Metadata:",
      session.metadata
    );

    /**
     * Get orderId from Checkout Session metadata
     */
    const orderIdString =
      session.metadata?.orderId;

    /**
     * Stripe CLI fixture events may not have
     * our ELARA orderId.
     *
     * Ignore those safely.
     */
    if (!orderIdString) {
      console.log(
        "ℹ️ No orderId found in Checkout Session metadata. Ignored."
      );

      return res.json({
        received: true,
        message:
          "No orderId metadata. Ignored.",
      });
    }

    const orderId = Number(orderIdString);

    if (
      !Number.isInteger(orderId) ||
      orderId <= 0
    ) {
      console.error(
        "❌ Invalid orderId:",
        orderIdString
      );

      return res.status(400).json({
        message: "Invalid orderId.",
      });
    }

    /**
     * Make sure the payment is actually paid.
     */
    if (session.payment_status !== "paid") {
      console.log(
        "⚠️ Checkout completed but payment is not marked paid."
      );

      return res.json({
        received: true,
      });
    }

    /**
     * Get PaymentIntent ID
     */
    let paymentIntentId: string | undefined;

    if (
      typeof session.payment_intent === "string"
    ) {
      paymentIntentId =
        session.payment_intent;
    }

    /**
     * Get customer ID safely
     */
    let customerId: string | null = null;

    if (session.customer) {
      if (typeof session.customer === "string") {
        customerId = session.customer;
      } else {
        customerId = session.customer.id;
      }
    }

    /**
     * Mark order as paid
     */
    try {
      await markOrderAsPaid(
        orderId,
        paymentIntentId,
        customerId
      );

      console.log(
        "✅ checkout.session.completed processed successfully"
      );
    } catch (error) {
      console.error(
        "❌ Failed to mark order as paid:",
        error
      );

      return res.status(500).json({
        message:
          "Failed to process successful payment.",
      });
    }

    return res.json({
      received: true,
    });
  }

  /**
   * ========================================================
   * PAYMENT INTENT SUCCEEDED
   * ========================================================
   */
  if (
    event.type === "payment_intent.succeeded"
  ) {
    const paymentIntent =
      event.data.object as Stripe.PaymentIntent;

    console.log("");
    console.log("💳 PAYMENT INTENT SUCCEEDED");

    console.log(
      "💳 PaymentIntent ID:",
      paymentIntent.id
    );

    console.log(
      "📦 PaymentIntent metadata:",
      paymentIntent.metadata
    );

    /**
     * Get orderId from PaymentIntent metadata
     */
    const orderIdString =
      paymentIntent.metadata?.orderId;

    /**
     * Ignore PaymentIntents that do not belong
     * to an ELARA order.
     */
    if (!orderIdString) {
      console.log(
        "ℹ️ No orderId in PaymentIntent metadata. Ignored."
      );

      return res.json({
        received: true,
      });
    }

    const orderId = Number(orderIdString);

    if (
      !Number.isInteger(orderId) ||
      orderId <= 0
    ) {
      console.error(
        "❌ Invalid orderId in PaymentIntent:",
        orderIdString
      );

      return res.status(400).json({
        message: "Invalid orderId.",
      });
    }

    /**
     * Get customer ID safely
     */
    let customerId: string | null = null;

    if (paymentIntent.customer) {
      if (
        typeof paymentIntent.customer === "string"
      ) {
        customerId =
          paymentIntent.customer;
      } else {
        customerId =
          paymentIntent.customer.id;
      }
    }

    /**
     * Mark order as paid
     */
    try {
      await markOrderAsPaid(
        orderId,
        paymentIntent.id,
        customerId
      );

      console.log(
        "✅ payment_intent.succeeded processed successfully"
      );
    } catch (error) {
      console.error(
        "❌ Failed to process PaymentIntent:",
        error
      );

      return res.status(500).json({
        message:
          "Failed to process successful payment.",
      });
    }

    return res.json({
      received: true,
    });
  }

  /**
   * ========================================================
   * OTHER STRIPE EVENTS
   * ========================================================
   */
  console.log(
    "ℹ️ Event ignored:",
    event.type
  );

  return res.json({
    received: true,
  });
}

