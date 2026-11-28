import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check, Package, ArrowRight, ShoppingBag } from "lucide-react";
import Navbar from "../components/Navbar";
import { apiFetch, getToken } from "../lib/api";

type Order = {
    id: number;
    status: string;
    paymentStatus?: string;
    total?: number | string;
    currency?: string;
    createdAt?: string;
    items?: { id: number; name: string; quantity: number }[];
};

export default function CheckoutSuccess() {
    const [searchParams] = useSearchParams();
    const sessionId = searchParams.get("session_id");

    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = getToken();

        /**
         * The payment already went through, so the cart is emptied here.
         * Server cart first, then the local copy, then tell the navbar.
         */
        localStorage.removeItem("elara_cart");

        const clearCart = async () => {
            if (!token) return;

            try {
                await apiFetch("/cart", { method: "DELETE" });
            } catch (error) {
                console.error("Clear cart after payment error:", error);
            }

            window.dispatchEvent(
                new CustomEvent("elara_cart_updated", {
                    detail: { count: 0 },
                })
            );
        };

        /**
         * The webhook flips the order to PAID a moment after the redirect,
         * so the latest order is read a few times before giving up.
         */
        const loadLatestOrder = async () => {
            if (!token) {
                setLoading(false);
                return;
            }

            for (let attempt = 0; attempt < 4; attempt++) {
                try {
                    const response = await apiFetch("/orders");

                    if (response.ok) {
                        const data = await response.json();
                        const orders: Order[] = Array.isArray(data.orders)
                            ? [...data.orders].sort(
                                  (a, b) =>
                                      new Date(b.createdAt ?? 0).getTime() -
                                      new Date(a.createdAt ?? 0).getTime()
                              )
                            : [];

                        if (orders.length) {
                            const paid = orders.filter(
                                (o) =>
                                    (o.paymentStatus ?? o.status) === "PAID"
                            );

                            if (paid.length) {
                                setOrder(paid[0]);
                                setLoading(false);
                                return;
                            }

                            if (attempt === 3) {
                                setOrder(orders[0]);
                            }
                        }
                    }
                } catch (error) {
                    console.error("Order lookup after payment error:", error);
                }

                await new Promise((resolve) =>
                    setTimeout(resolve, 1500)
                );
            }

            setLoading(false);
        };

        clearCart();
        loadLatestOrder();
    }, []);

    const paid = order
        ? (order.paymentStatus ?? order.status) === "PAID"
        : false;

    return (
        <main className="min-h-screen bg-[#F7F4EF] text-[#171311] flex flex-col justify-between">
            <Navbar />

            <div className="flex-grow w-full max-w-[760px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
                <div className="bg-white border border-[#E3DDD3] rounded-2xl shadow-sm px-6 sm:px-14 py-12 sm:py-16 text-center">
                    <div className="w-20 h-20 rounded-full bg-[#F7F4EF] border border-[#E3DDD3] flex items-center justify-center mx-auto mb-8">
                        <Check className="w-9 h-9 text-[#8C7A5B]" strokeWidth={1.5} />
                    </div>

                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#8C7A5B] font-semibold mb-4">
                        Thank You
                    </p>

                    <h1 className="font-serif text-3xl sm:text-4xl text-[#171311] mb-5">
                        Order Confirmed
                    </h1>

                    <p className="text-sm text-[#59534E] font-light leading-relaxed max-w-md mx-auto">
                        Your payment was received and your ELARA order is now
                        being prepared. A little patience, and the ritual is on
                        its way.
                    </p>

                    {order && (
                        <div className="mt-10 border border-[#E3DDD3] rounded-xl bg-[#FDFBF7] px-6 py-6 text-left">
                            <div className="flex items-center justify-between gap-4 flex-wrap">
                                <div>
                                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8C7A5B] font-semibold mb-1">
                                        Order
                                    </span>
                                    <span className="font-serif text-xl text-[#171311]">
                                        #{order.id}
                                    </span>
                                </div>

                                <div className="text-right">
                                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8C7A5B] font-semibold mb-1">
                                        Total
                                    </span>
                                    <span className="text-sm text-[#171311]">
                                        {order.total !== undefined
                                            ? `${Number(order.total).toFixed(2)} ${(
                                                  order.currency ?? "usd"
                                              ).toUpperCase()}`
                                            : "—"}
                                    </span>
                                </div>

                                <div className="text-right">
                                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8C7A5B] font-semibold mb-1">
                                        Status
                                    </span>
                                    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#171311]">
                                        <span className="w-2 h-2 rounded-full bg-[#8C7A5B]" />
                                        {paid ? "Paid" : "Processing"}
                                    </span>
                                </div>
                            </div>

                            {order.items && order.items.length > 0 && (
                                <ul className="mt-6 pt-5 border-t border-[#E3DDD3] space-y-2">
                                    {order.items.map((item) => (
                                        <li
                                            key={item.id}
                                            className="flex items-center justify-between text-xs text-[#59534E]"
                                        >
                                            <span>
                                                {item.name}
                                                <span className="text-[#8C7A5B]">
                                                    {" "}
                                                    × {item.quantity}
                                                </span>
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}

                    {!order && !loading && (
                        <p className="mt-8 text-[11px] uppercase tracking-[0.18em] text-[#8C7A5B]">
                            Your order is saved in My Orders
                        </p>
                    )}

                    {sessionId && (
                        <p className="mt-6 text-[9px] uppercase tracking-[0.16em] text-[#B9B3AA] break-all">
                            Payment reference {sessionId}
                        </p>
                    )}

                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                        <Link
                            to="/my-orders"
                            className="inline-flex items-center gap-2 bg-[#171311] text-white px-8 py-3.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-[#8C7A5B] transition-colors"
                        >
                            <Package className="w-4 h-4" />
                            My Orders
                        </Link>

                        <Link
                            to="/shop"
                            className="inline-flex items-center gap-2 border border-[#171311] text-[#171311] px-8 py-3.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-[#171311] hover:text-white transition-colors"
                        >
                            <ShoppingBag className="w-4 h-4" />
                            Continue Shopping
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>
                </div>
            </div>

            <footer className="bg-[#1A1412] text-white">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="min-h-[65px] flex flex-col md:flex-row items-center justify-between gap-[15px] py-[20px]">
                        <p className="m-0 text-[7px] tracking-[0.12em] uppercase font-sans text-[#88827A]">
                            © 2026 ELARA. ALL RIGHTS RESERVED.
                        </p>
                        <p className="m-0 text-[7px] tracking-[0.24em] uppercase font-sans text-[#88827A]">
                            MADE FOR THE MOMENTS THAT MATTER
                        </p>
                    </div>
                </div>
            </footer>
        </main>
    );
}
