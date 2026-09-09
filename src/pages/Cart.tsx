
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    Minus,
    Plus,
    ShoppingBag,
    Trash2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import { apiFetch, getToken } from "../lib/api";

type Product = {
    id: number;
    name: string;
    price: number | string;
    image?: string | null;
    stock: number;
};

type CartItem = {
    id: number;
    productId: number;
    quantity: number;
    product: Product;
};

function getCartCount(items: CartItem[]) {
    return items.reduce((sum, item) => sum + item.quantity, 0);
}

function notifyCartUpdated(items: CartItem[]) {
    window.dispatchEvent(
        new CustomEvent("elara_cart_updated", {
            detail: {
                count: getCartCount(items),
            },
        })
    );
}

export default function Cart() {
    const navigate = useNavigate();

    const [items, setItems] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingProductId, setUpdatingProductId] = useState<number | null>(
        null
    );
    const [error, setError] = useState("");

    useEffect(() => {
        const loadCart = async () => {
            if (!getToken()) {
                navigate("/auth");
                return;
            }

            try {
                setLoading(true);
                setError("");

                const response = await apiFetch("/cart");

                if (response.status === 401) {
                    navigate("/auth");
                    return;
                }

                if (!response.ok) {
                    throw new Error("Unable to load cart.");
                }

                const data = await response.json();
                const cartItems: CartItem[] = data.cart?.items ?? [];

                setItems(cartItems);

                // Keep Navbar count synchronized
                notifyCartUpdated(cartItems);
            } catch (err) {
                console.error("Load cart error:", err);
                setError("Unable to load your cart. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        loadCart();
    }, [navigate]);

    const updateQuantity = async (
        productId: number,
        newQuantity: number
    ) => {
        if (newQuantity < 1) return;

        try {
            setUpdatingProductId(productId);
            setError("");

            const response = await apiFetch(`/cart/items/${productId}`, {
                method: "PATCH",
                body: JSON.stringify({
                    quantity: newQuantity,
                }),
            });

            if (response.status === 401) {
                navigate("/auth");
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to update quantity.");
            }

            const updatedItems: CartItem[] = data.cart?.items ?? [];

            setItems(updatedItems);

            // Update Navbar without another API request
            notifyCartUpdated(updatedItems);
        } catch (err) {
            console.error("Update quantity error:", err);

            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to update quantity."
            );
        } finally {
            setUpdatingProductId(null);
        }
    };

    const removeItem = async (productId: number) => {
        try {
            setUpdatingProductId(productId);
            setError("");

            const response = await apiFetch(
                `/cart/items/${productId}`,
                {
                    method: "DELETE",
                }
            );

            if (response.status === 401) {
                navigate("/auth");
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to remove item.");
            }

            const updatedItems: CartItem[] = data.cart?.items ?? [];

            setItems(updatedItems);

            // Update Navbar without another API request
            notifyCartUpdated(updatedItems);
        } catch (err) {
            console.error("Remove item error:", err);

            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to remove item."
            );
        } finally {
            setUpdatingProductId(null);
        }
    };

    const clearCart = async () => {
        try {
            setUpdatingProductId(-1);
            setError("");

            const response = await apiFetch("/cart", {
                method: "DELETE",
            });

            if (response.status === 401) {
                navigate("/auth");
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to clear cart.");
            }

            setItems([]);

            // Cart is now empty
            window.dispatchEvent(
                new CustomEvent("elara_cart_updated", {
                    detail: {
                        count: 0,
                    },
                })
            );
        } catch (err) {
            console.error("Clear cart error:", err);

            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to clear cart."
            );
        } finally {
            setUpdatingProductId(null);
        }
    };

    const subtotal = items.reduce(
        (sum, item) =>
            sum + Number(item.product.price) * item.quantity,
        0
    );

    const shipping = subtotal === 0 ? 0 : subtotal >= 1000 ? 0 : 75;

    const total = subtotal + shipping;

    if (loading) {
        return (
            <>
                <Navbar />

                <main className="min-h-[70vh] flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-8 h-8 border border-black border-t-transparent rounded-full animate-spin mx-auto mb-4" />

                        <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                            Loading cart
                        </p>
                    </div>
                </main>
            </>
        );
    }

    return (
        <div className="min-h-screen bg-white text-black">
            <Navbar />

            <main className="max-w-[1400px] mx-auto px-6 md:px-10 py-12 md:py-20">
                {/* Header */}
                <div className="flex items-end justify-between gap-6 mb-12">
                    <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-4">
                            Your selection
                        </p>

                        <h1 className="font-serif text-4xl md:text-5xl">
                            Shopping Cart
                        </h1>
                    </div>

                    {items.length > 0 && (
                        <button
                            onClick={clearCart}
                            disabled={updatingProductId === -1}
                            className="hidden md:flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-gray-500 hover:text-black transition disabled:opacity-50"
                        >
                            <Trash2 size={15} strokeWidth={1.5} />
                            Clear cart
                        </button>
                    )}
                </div>

                {error && (
                    <div className="mb-8 border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
                        {error}
                    </div>
                )}

                {items.length === 0 ? (
                    /* Empty Cart */
                    <section className="min-h-[45vh] flex items-center justify-center">
                        <div className="text-center max-w-md">
                            <ShoppingBag
                                size={36}
                                strokeWidth={1}
                                className="mx-auto mb-6"
                            />

                            <h2 className="font-serif text-3xl mb-3">
                                Your cart is empty
                            </h2>

                            <p className="text-sm text-gray-500 leading-7 mb-8">
                                Discover our collection of sculptural candles
                                and considered fragrances.
                            </p>

                            <Link
                                to="/shop"
                                className="inline-flex items-center justify-center bg-black text-white px-8 py-4 text-xs uppercase tracking-[0.2em] hover:opacity-80 transition"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </section>
                ) : (
                    <section className="grid lg:grid-cols-[1fr_380px] gap-12 lg:gap-20">
                        {/* Cart Items */}
                        <div>
                            <div className="border-t border-gray-200">
                                {items.map((item) => {
                                    const price = Number(item.product.price);
                                    const isUpdating =
                                        updatingProductId === item.productId;

                                    return (
                                        <div
                                            key={item.id}
                                            className="py-7 border-b border-gray-200"
                                        >
                                            <div className="grid grid-cols-[100px_1fr] md:grid-cols-[140px_1fr_auto] gap-5 md:gap-8">
                                                {/* Image */}
                                                <Link
                                                    to={`/shop/${item.product.id}`}
                                                    className="block aspect-square bg-[#f5f3f0] overflow-hidden"
                                                >
                                                    {item.product.image ? (
                                                        <img
                                                            src={
                                                                item.product
                                                                    .image
                                                            }
                                                            alt={
                                                                item.product
                                                                    .name
                                                            }
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <ShoppingBag
                                                                size={24}
                                                                strokeWidth={
                                                                    1
                                                                }
                                                            />
                                                        </div>
                                                    )}
                                                </Link>

                                                {/* Product Info */}
                                                <div className="flex flex-col justify-between py-1">
                                                    <div>
                                                        <Link
                                                            to={`/shop/${item.product.id}`}
                                                            className="font-serif text-xl md:text-2xl hover:opacity-60 transition"
                                                        >
                                                            {
                                                                item.product
                                                                    .name
                                                            }
                                                        </Link>

                                                        <p className="text-sm text-gray-500 mt-2">
                                                            EGP{" "}
                                                            {price.toLocaleString(
                                                                "en-EG",
                                                                {
                                                                    minimumFractionDigits:
                                                                        2,
                                                                    maximumFractionDigits:
                                                                        2,
                                                                }
                                                            )}
                                                        </p>
                                                    </div>

                                                    {/* Quantity */}
                                                    <div className="flex items-center gap-4 mt-5">
                                                        <div className="flex items-center border border-gray-200">
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    updateQuantity(
                                                                        item.productId,
                                                                        item.quantity -
                                                                        1
                                                                    )
                                                                }
                                                                disabled={
                                                                    isUpdating ||
                                                                    item.quantity <=
                                                                    1
                                                                }
                                                                className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 transition disabled:opacity-30"
                                                                aria-label="Decrease quantity"
                                                            >
                                                                <Minus
                                                                    size={14}
                                                                    strokeWidth={
                                                                        1.5
                                                                    }
                                                                />
                                                            </button>

                                                            <span className="w-10 text-center text-sm">
                                                                {
                                                                    item.quantity
                                                                }
                                                            </span>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    updateQuantity(
                                                                        item.productId,
                                                                        item.quantity +
                                                                        1
                                                                    )
                                                                }
                                                                disabled={
                                                                    isUpdating ||
                                                                    item.quantity >=
                                                                    item
                                                                        .product
                                                                        .stock
                                                                }
                                                                className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 transition disabled:opacity-30"
                                                                aria-label="Increase quantity"
                                                            >
                                                                <Plus
                                                                    size={14}
                                                                    strokeWidth={
                                                                        1.5
                                                                    }
                                                                />
                                                            </button>
                                                        </div>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                removeItem(
                                                                    item.productId
                                                                )
                                                            }
                                                            disabled={
                                                                isUpdating
                                                            }
                                                            className="text-xs uppercase tracking-[0.12em] text-gray-400 hover:text-black transition disabled:opacity-40"
                                                        >
                                                            Remove
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* Item Total */}
                                                <div className="hidden md:flex flex-col items-end justify-between py-1">
                                                    <p className="text-sm">
                                                        EGP{" "}
                                                        {(
                                                            price *
                                                            item.quantity
                                                        ).toLocaleString(
                                                            "en-EG",
                                                            {
                                                                minimumFractionDigits:
                                                                    2,
                                                                maximumFractionDigits:
                                                                    2,
                                                            }
                                                        )}
                                                    </p>

                                                    {isUpdating && (
                                                        <div className="w-4 h-4 border border-black border-t-transparent rounded-full animate-spin" />
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Mobile Clear Cart */}
                            <button
                                onClick={clearCart}
                                disabled={updatingProductId === -1}
                                className="md:hidden mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-gray-500 hover:text-black transition disabled:opacity-50"
                            >
                                <Trash2 size={15} strokeWidth={1.5} />
                                Clear cart
                            </button>

                            <Link
                                to="/shop"
                                className="inline-flex items-center gap-2 mt-10 text-xs uppercase tracking-[0.15em] hover:opacity-50 transition"
                            >
                                <ArrowLeft size={15} strokeWidth={1.5} />
                                Continue shopping
                            </Link>
                        </div>

                        {/* Summary */}
                        <aside className="lg:sticky lg:top-28 h-fit">
                            <div className="bg-[#f7f5f2] p-7 md:p-9">
                                <h2 className="font-serif text-2xl mb-8">
                                    Order Summary
                                </h2>

                                <div className="space-y-4 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">
                                            Subtotal
                                        </span>

                                        <span>
                                            EGP{" "}
                                            {subtotal.toLocaleString(
                                                "en-EG",
                                                {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2,
                                                }
                                            )}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-500">
                                            Shipping
                                        </span>

                                        <span>
                                            {shipping === 0
                                                ? "Free"
                                                : `EGP ${shipping.toLocaleString(
                                                    "en-EG"
                                                )}`}
                                        </span>
                                    </div>
                                </div>

                                {subtotal > 0 && subtotal < 1000 && (
                                    <p className="text-xs text-gray-500 leading-5 mt-5">
                                        Free shipping on orders over EGP
                                        1,000.
                                    </p>
                                )}

                                <div className="border-t border-gray-300 mt-7 pt-6 flex justify-between items-center">
                                    <span className="text-xs uppercase tracking-[0.15em]">
                                        Total
                                    </span>

                                    <span className="font-serif text-2xl">
                                        EGP{" "}
                                        {total.toLocaleString("en-EG", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => navigate("/checkout")}
                                    className="w-full mt-8 bg-black text-white py-4 text-xs uppercase tracking-[0.2em] hover:opacity-80 transition"
                                >
                                    Proceed to checkout
                                </button>

                                <p className="text-[10px] text-gray-400 text-center mt-5 leading-5">
                                    Secure checkout · Cash on delivery
                                    available
                                </p>
                            </div>
                        </aside>
                    </section>
                )}
            </main>

            {/* Footer */}
            <footer className="border-t border-gray-100 mt-10">
                <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                        © {new Date().getFullYear()} ELARA ESSENCE
                    </p>

                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                        Crafted for slower living
                    </p>
                </div>
            </footer>
        </div>
    );
}

