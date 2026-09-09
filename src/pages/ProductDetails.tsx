
import { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
    Heart,
    ShoppingBag,
    ArrowLeft,
    ShieldCheck,
    Truck,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { apiFetch, getToken } from "../lib/api";

type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
    scent: string;
    stock?: number;
};

type CartProduct = {
    id: number;
    name: string;
    price: number | string;
    image: string;
};

type CartItem = {
    id: number;
    productId: number;
    quantity: number;
    product: CartProduct;
};

type Cart = {
    id: number;
    items: CartItem[];
};

type CartResponse = {
    cart?: Cart;
    message?: string;
};

export default function ProductDetail() {
    const location = useLocation();
    const navigate = useNavigate();

    const product = location.state?.product as Product | undefined;

    const [quantity, setQuantity] = useState(1);
    const [isLiked, setIsLiked] = useState(false);
    const [isAdded, setIsAdded] = useState(false);
    const [wishlistCount, setWishlistCount] = useState(0);
    const [cartCount, setCartCount] = useState(0);

    const [isAdding, setIsAdding] = useState(false);
    const [isBuying, setIsBuying] = useState(false);

    const [cachedCart, setCachedCart] = useState<Cart | null>(null);

    /*
    |--------------------------------------------------------------------------
    | LOAD WISHLIST
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        if (!product) return;

        const loadWishlist = () => {
            try {
                const savedWishlist = localStorage.getItem(
                    "elara_wishlist"
                );

                const wishlist: number[] = savedWishlist
                    ? JSON.parse(savedWishlist)
                    : [];

                const safeWishlist = Array.isArray(wishlist)
                    ? wishlist
                    : [];

                setIsLiked(
                    safeWishlist.includes(product.id)
                );

                setWishlistCount(
                    safeWishlist.length
                );
            } catch (error) {
                console.error(
                    "Wishlist loading error:",
                    error
                );

                setIsLiked(false);
                setWishlistCount(0);
            }
        };

        loadWishlist();

        /*
         * Listen for wishlist changes coming from
         * Navbar, Shop, Wishlist page, etc.
         */
        window.addEventListener(
            "elara_wishlist_updated",
            loadWishlist
        );

        window.addEventListener(
            "storage",
            loadWishlist
        );

        return () => {
            window.removeEventListener(
                "elara_wishlist_updated",
                loadWishlist
            );

            window.removeEventListener(
                "storage",
                loadWishlist
            );
        };
    }, [product]);

    /*
    |--------------------------------------------------------------------------
    | PRELOAD CART
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        if (!product || !getToken()) return;

        let cancelled = false;

        const preloadCart = async () => {
            try {
                const response = await apiFetch(
                    "/cart"
                );

                if (!response.ok) return;

                const data: CartResponse =
                    await response.json();

                if (
                    !cancelled &&
                    data.cart
                ) {
                    setCachedCart(data.cart);

                    const count =
                        data.cart.items.reduce(
                            (sum, item) =>
                                sum + item.quantity,
                            0
                        );

                    setCartCount(count);

                    window.dispatchEvent(
                        new CustomEvent(
                            "elara_cart_updated",
                            {
                                detail: {
                                    count,
                                },
                            }
                        )
                    );
                }
            } catch (error) {
                console.error(
                    "Cart preload error:",
                    error
                );
            }
        };

        preloadCart();

        return () => {
            cancelled = true;
        };
    }, [product]);

    /*
    |--------------------------------------------------------------------------
    | CART COUNT
    |--------------------------------------------------------------------------
    */

    const updateCartCount = (
        items: CartItem[]
    ) => {
        const count = items.reduce(
            (sum, item) =>
                sum + item.quantity,
            0
        );

        setCartCount(count);

        window.dispatchEvent(
            new CustomEvent(
                "elara_cart_updated",
                {
                    detail: {
                        count,
                    },
                }
            )
        );

        return count;
    };

    /*
    |--------------------------------------------------------------------------
    | WISHLIST TOGGLE
    |--------------------------------------------------------------------------
    */

    const toggleWishlist = () => {
        if (!product) return;

        try {
            const savedWishlist =
                localStorage.getItem(
                    "elara_wishlist"
                );

            const wishlist: number[] =
                savedWishlist
                    ? JSON.parse(
                        savedWishlist
                    )
                    : [];

            const currentWishlist =
                Array.isArray(wishlist)
                    ? wishlist
                    : [];

            let updatedWishlist: number[];
            let liked: boolean;

            if (
                currentWishlist.includes(
                    product.id
                )
            ) {
                /*
                 * REMOVE FROM WISHLIST
                 */

                updatedWishlist =
                    currentWishlist.filter(
                        (id) =>
                            id !== product.id
                    );

                liked = false;
            } else {
                /*
                 * ADD TO WISHLIST
                 */

                updatedWishlist = [
                    ...currentWishlist,
                    product.id,
                ];

                liked = true;
            }

            /*
             * Save immediately
             */
            localStorage.setItem(
                "elara_wishlist",
                JSON.stringify(
                    updatedWishlist
                )
            );

            /*
             * Update this page immediately
             */
            setIsLiked(liked);

            setWishlistCount(
                updatedWishlist.length
            );

            /*
             * IMPORTANT:
             * Notify Navbar + Wishlist + any
             * other component listening for changes.
             */
            window.dispatchEvent(
                new CustomEvent(
                    "elara_wishlist_updated",
                    {
                        detail: {
                            count:
                                updatedWishlist.length,
                            ids:
                                updatedWishlist,
                        },
                    }
                )
            );
        } catch (error) {
            console.error(
                "Wishlist update error:",
                error
            );
        }
    };

    /*
    |--------------------------------------------------------------------------
    | ADD TO CART
    |--------------------------------------------------------------------------
    */

    const handleAddToCart = async () => {
        if (
            !product ||
            isAdding ||
            isBuying
        ) {
            return;
        }

        if (!getToken()) {
            navigate("/auth");
            return;
        }

        setIsAdding(true);

        try {
            const response =
                await apiFetch(
                    "/cart/items",
                    {
                        method: "POST",
                        body: JSON.stringify({
                            productId:
                                product.id,
                            quantity,
                        }),
                    }
                );

            const data: CartResponse =
                await response.json();

            if (!response.ok) {
                if (
                    response.status ===
                    401
                ) {
                    localStorage.removeItem(
                        "token"
                    );

                    navigate("/auth");
                    return;
                }

                alert(
                    data.message ||
                    "Unable to add product to cart."
                );

                return;
            }

            if (data.cart) {
                setCachedCart(
                    data.cart
                );

                updateCartCount(
                    data.cart.items
                );
            }

            setIsAdded(true);
        } catch (error) {
            console.error(
                "Add to cart error:",
                error
            );

            alert(
                "Something went wrong. Please try again."
            );
        } finally {
            setIsAdding(false);
        }
    };

    /*
    |--------------------------------------------------------------------------
    | BUY NOW
    |--------------------------------------------------------------------------
    */

    const handleBuyNow = async () => {
        if (
            !product ||
            isBuying ||
            isAdding
        ) {
            return;
        }

        if (!getToken()) {
            navigate("/auth");
            return;
        }

        setIsBuying(true);

        try {
            const response =
                await apiFetch(
                    "/cart/items",
                    {
                        method: "POST",
                        body: JSON.stringify({
                            productId:
                                product.id,
                            quantity,
                        }),
                    }
                );

            const data: CartResponse =
                await response.json();

            if (!response.ok) {
                if (
                    response.status ===
                    401
                ) {
                    localStorage.removeItem(
                        "token"
                    );

                    navigate("/auth");
                    return;
                }

                alert(
                    data.message ||
                    "Unable to add product to cart."
                );

                return;
            }

            if (!data.cart) {
                alert(
                    "Unable to prepare checkout."
                );

                return;
            }

            setCachedCart(
                data.cart
            );

            updateCartCount(
                data.cart.items
            );

            setIsAdded(true);

            navigate("/checkout", {
                state: {
                    cart: data.cart,
                },
            });
        } catch (error) {
            console.error(
                "Buy now error:",
                error
            );

            alert(
                "Something went wrong. Please try again."
            );
        } finally {
            setIsBuying(false);
        }
    };

    /*
    |--------------------------------------------------------------------------
    | PRODUCT NOT FOUND
    |--------------------------------------------------------------------------
    */

    if (!product) {
        return (
            <div className="min-h-screen bg-[#F7F4EF] flex flex-col items-center justify-center text-center px-4">
                <h2 className="font-serif text-2xl mb-4 text-[#1A1917]">
                    Product not found
                </h2>

                <Link
                    to="/shop"
                    className="bg-[#1A1917] text-white px-6 py-3 rounded-full text-xs uppercase tracking-widest"
                >
                    Back to Shop
                </Link>
            </div>
        );
    }

    /*
    |--------------------------------------------------------------------------
    | UI
    |--------------------------------------------------------------------------
    */

    return (
        <main className="min-h-screen bg-[#F7F4EF] text-[#171311] flex flex-col justify-between">

            <Navbar />

            <div className="max-w-[1200px] mx-auto w-full px-5 sm:px-8 py-12 flex-grow">

                <button
                    type="button"
                    onClick={() =>
                        navigate("/shop")
                    }
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#6B655F] hover:text-[#1A1917] mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />

                    Back to Shop
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                    {/* PRODUCT IMAGE */}

                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[#EFEAE2] border border-[#E3DDD3] shadow-sm">

                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover"
                        />

                        {/* WISHLIST */}

                        <button
                            type="button"
                            onClick={
                                toggleWishlist
                            }
                            aria-label={
                                isLiked
                                    ? "Remove from wishlist"
                                    : "Add to wishlist"
                            }
                            className={`absolute right-6 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 shadow-md ${isLiked
                                    ? "bg-[#1A1917] text-[#A38D64]"
                                    : "bg-white/90 text-[#1A1917] hover:bg-[#1A1917] hover:text-white"
                                }`}
                        >
                            <Heart
                                className={`h-5 w-5 ${isLiked
                                        ? "fill-current"
                                        : ""
                                    }`}
                            />
                        </button>

                    </div>

                    {/* PRODUCT INFO */}

                    <div className="flex flex-col justify-center">

                        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8C7A5B] mb-2">
                            {product.category}
                        </span>

                        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#1A1917] font-normal mb-4">
                            {product.name}
                        </h1>

                        <span className="text-xl font-medium text-[#1A1917] mb-6">
                            {product.price.toLocaleString(
                                "en-EG"
                            )}{" "}
                            EGP
                        </span>

                        <p className="text-sm font-light text-[#59534E] leading-relaxed mb-6">
                            Aromatic Notes:{" "}
                            <strong className="font-medium text-[#1A1917]">
                                {product.scent}
                            </strong>
                        </p>

                        <p className="text-xs text-[#59534E] leading-relaxed mb-8 font-light border-y border-[#E3DDD3] py-4">
                            Hand-poured using 100%
                            natural soy and
                            coconut wax. Clean
                            burning,
                            cruelty-free, and
                            designed to infuse your
                            private sanctuary with
                            subtle, lasting warmth.
                        </p>

                        {/* QUANTITY */}

                        <div className="flex items-center gap-4 mb-8">

                            <span className="text-xs uppercase tracking-wider text-[#59534E]">
                                Quantity
                            </span>

                            <div className="flex items-center border border-[#E3DDD3] rounded-xl bg-white">

                                <button
                                    type="button"
                                    onClick={() =>
                                        setQuantity(
                                            Math.max(
                                                1,
                                                quantity -
                                                1
                                            )
                                        )
                                    }
                                    disabled={
                                        isAdding ||
                                        isBuying
                                    }
                                    className="px-4 py-2 text-sm text-[#1A1917] hover:bg-[#F7F4EF] rounded-l-xl transition-colors disabled:opacity-50"
                                >
                                    -
                                </button>

                                <span className="px-4 text-xs font-medium text-[#1A1917]">
                                    {quantity}
                                </span>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setQuantity(
                                            quantity +
                                            1
                                        )
                                    }
                                    disabled={
                                        isAdding ||
                                        isBuying
                                    }
                                    className="px-4 py-2 text-sm text-[#1A1917] hover:bg-[#F7F4EF] rounded-r-xl transition-colors disabled:opacity-50"
                                >
                                    +
                                </button>

                            </div>
                        </div>

                        {/* ACTIONS */}

                        <div className="flex flex-col sm:flex-row gap-4">

                            <button
                                type="button"
                                onClick={
                                    handleAddToCart
                                }
                                disabled={
                                    isAdding ||
                                    isBuying
                                }
                                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl text-xs uppercase tracking-[0.2em] font-medium transition-all shadow-sm disabled:opacity-60 disabled:cursor-not-allowed ${isAdded
                                        ? "bg-[#1A1917] text-white font-bold"
                                        : "bg-white border border-[#1A1917] text-[#1A1917] hover:bg-[#1A1917] hover:text-white"
                                    }`}
                            >
                                <ShoppingBag className="w-4 h-4" />

                                {isAdding
                                    ? "Adding..."
                                    : isAdded
                                        ? "Added to Cart"
                                        : "Add to Cart"}
                            </button>

                            <button
                                type="button"
                                onClick={
                                    handleBuyNow
                                }
                                disabled={
                                    isBuying ||
                                    isAdding
                                }
                                className="flex-1 bg-[#1A1917] text-white py-4 rounded-xl text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#8C7A5B] transition-colors shadow-sm text-center disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isBuying
                                    ? "Processing..."
                                    : "Buy Now"}
                            </button>

                        </div>

                        {/* FEATURES */}

                        <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-[#E3DDD3] text-[11px] text-[#59534E]">

                            <div className="flex items-center gap-2">
                                <Truck className="w-4 h-4 text-[#8C7A5B]" />

                                Fast shipping across
                                Egypt
                            </div>

                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-[#8C7A5B]" />

                                Guaranteed secure
                                checkout
                            </div>

                        </div>

                    </div>

                </div>
            </div>

            <footer className="w-full bg-[#292722] text-[#F1EEE8] py-8 text-center text-[7px] tracking-[0.2em] uppercase mt-12">
                © 2026 ELARA. ALL RIGHTS RESERVED.
            </footer>

        </main>
    );
}

