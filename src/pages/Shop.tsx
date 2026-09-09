
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Heart,
    ShoppingBag,
    ArrowUpRight,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { apiFetch, getToken } from "../lib/api";

type Product = {
    id: number;
    name: string;
    category: string;
    scent: string;
    price: number;
    image: string;
    fallback: string;
    badge?: string;
};

type ApiProduct = {
    id: number;
    name: string;
    category: string;
    scent: string | null;
    price: string | number;
    image: string;
    fallback: string | null;
};

const API_URL = "http://localhost:5000/api";

export default function ShopPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    /*
     * ============================================================
     * WISHLIST
     * ============================================================
     */
    const [wishlist, setWishlist] = useState<number[]>(() => {
        try {
            const saved = localStorage.getItem("elara_wishlist");

            if (!saved) {
                return [];
            }

            const parsed = JSON.parse(saved);

            return Array.isArray(parsed)
                ? parsed.map(Number).filter(Number.isFinite)
                : [];
        } catch {
            return [];
        }
    });

    /*
     * ============================================================
     * CART NOTIFICATION
     * ============================================================
     */
    const [cartNotification, setCartNotification] = useState<{
        show: boolean;
        type: "success" | "error";
        message: string;
        productName?: string;
    }>({
        show: false,
        type: "success",
        message: "",
    });

    const [addingToCart, setAddingToCart] =
        useState<number | null>(null);

    const [selectedCategory, setSelectedCategory] =
        useState("ALL");

    const navigate = useNavigate();

    /*
     * ============================================================
     * GET PRODUCTS
     * ============================================================
     */
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `${API_URL}/products`
                );

                if (!response.ok) {
                    throw new Error(
                        "Failed to fetch products"
                    );
                }

                const data = await response.json();

                const mappedProducts: Product[] =
                    Array.isArray(data.products)
                        ? data.products.map(
                            (product: ApiProduct) => ({
                                id: product.id,
                                name: product.name,
                                category:
                                    product.category,
                                scent:
                                    product.scent ?? "",
                                price: Number(
                                    product.price
                                ),
                                image:
                                    product.image,
                                fallback:
                                    product.fallback ??
                                    "",

                                ...(product.id === 1
                                    ? {
                                        badge:
                                            "BEST SELLER",
                                    }
                                    : product.id === 3
                                        ? {
                                            badge: "NEW",
                                        }
                                        : {}),
                            })
                        )
                        : [];

                setProducts(mappedProducts);
            } catch (err) {
                console.error(
                    "Products fetch error:",
                    err
                );

                setError(
                    "Unable to load products. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    /*
     * ============================================================
     * WISHLIST SAVE
     *
     * IMPORTANT:
     * We only save when THIS page changes the wishlist.
     * We do NOT have an event listener that calls setWishlist
     * and creates a save/event loop.
     * ============================================================
     */
    useEffect(() => {
        try {
            localStorage.setItem(
                "elara_wishlist",
                JSON.stringify(wishlist)
            );

            window.dispatchEvent(
                new CustomEvent(
                    "elara_wishlist_updated",
                    {
                        detail: {
                            count: wishlist.length,
                            ids: wishlist,
                        },
                    }
                )
            );
        } catch (error) {
            console.error(
                "Wishlist save error:",
                error
            );
        }
    }, [wishlist]);

    /*
     * ============================================================
     * WISHLIST SYNC
     *
     * storage = changes from another browser tab
     *
     * elara_wishlist_updated = changes from another component
     * in the SAME React application.
     *
     * IMPORTANT:
     * We intentionally DO NOT listen to
     * elara_wishlist_updated here.
     *
     * Otherwise this component would receive its own event,
     * call setWishlist(), trigger the save effect again,
     * and create an infinite update loop.
     * ============================================================
     */
    useEffect(() => {
        const loadWishlistFromStorage = () => {
            try {
                const saved =
                    localStorage.getItem(
                        "elara_wishlist"
                    );

                if (!saved) {
                    setWishlist([]);
                    return;
                }

                const parsed = JSON.parse(saved);

                setWishlist(
                    Array.isArray(parsed)
                        ? parsed
                            .map(Number)
                            .filter(
                                Number.isFinite
                            )
                        : []
                );
            } catch (error) {
                console.error(
                    "Wishlist sync error:",
                    error
                );

                setWishlist([]);
            }
        };

        /*
         * The browser fires storage events when localStorage
         * changes from ANOTHER tab/window.
         */
        window.addEventListener(
            "storage",
            loadWishlistFromStorage
        );

        return () => {
            window.removeEventListener(
                "storage",
                loadWishlistFromStorage
            );
        };
    }, []);

    /*
     * ============================================================
     * WISHLIST TOGGLE
     * ============================================================
     */
    const toggleWishlist = (id: number) => {
        setWishlist((current) => {
            if (current.includes(id)) {
                return current.filter(
                    (item) => item !== id
                );
            }

            return [...current, id];
        });
    };

    /*
     * ============================================================
     * SHOW CART NOTIFICATION
     * ============================================================
     */
    const showCartNotification = (
        type: "success" | "error",
        message: string,
        productName?: string
    ) => {
        setCartNotification({
            show: true,
            type,
            message,
            productName,
        });

        window.setTimeout(() => {
            setCartNotification((current) => ({
                ...current,
                show: false,
            }));
        }, 2500);
    };

    /*
     * ============================================================
     * ADD TO CART
     * ============================================================
     */
    const toggleCart = async (id: number) => {
        if (!getToken()) {
            navigate("/auth");
            return;
        }

        if (addingToCart === id) {
            return;
        }

        const selectedProduct =
            products.find(
                (product) =>
                    product.id === id
            );

        setAddingToCart(id);

        try {
            const response = await apiFetch(
                "/cart/items",
                {
                    method: "POST",
                    body: JSON.stringify({
                        productId: id,
                        quantity: 1,
                    }),
                }
            );

            const data =
                await response.json();

            if (!response.ok) {
                showCartNotification(
                    "error",
                    data.message ||
                    "Unable to add product.",
                    selectedProduct?.name
                );

                return;
            }

            /*
             * Try to read cart count from backend response.
             */
            let cartCount: number | null =
                null;

            if (
                typeof data.cart?.itemCount ===
                "number"
            ) {
                cartCount =
                    data.cart.itemCount;
            } else if (
                typeof data.cart?.count ===
                "number"
            ) {
                cartCount =
                    data.cart.count;
            } else if (
                Array.isArray(
                    data.cart?.items
                )
            ) {
                cartCount =
                    data.cart.items.reduce(
                        (
                            total: number,
                            item: {
                                quantity?: number;
                            }
                        ) =>
                            total +
                            Number(
                                item.quantity || 0
                            ),
                        0
                    );
            } else if (
                typeof data.cartCount ===
                "number"
            ) {
                cartCount =
                    data.cartCount;
            } else if (
                typeof data.count ===
                "number"
            ) {
                cartCount = data.count;
            }

            /*
             * Tell Navbar to update immediately.
             *
             * If backend didn't return a count,
             * Navbar can fetch the cart itself.
             */
            window.dispatchEvent(
                new CustomEvent(
                    "elara_cart_updated",
                    {
                        detail: {
                            count:
                                cartCount ??
                                undefined,
                        },
                    }
                )
            );

            showCartNotification(
                "success",
                "Added to your cart",
                selectedProduct?.name
            );
        } catch (error) {
            console.error(
                "Add to cart error:",
                error
            );

            showCartNotification(
                "error",
                "Something went wrong.",
                selectedProduct?.name
            );
        } finally {
            setAddingToCart(null);
        }
    };

    /*
     * ============================================================
     * PRODUCT DETAILS
     * ============================================================
     */
    const handleProductClick = (
        product: Product
    ) => {
        navigate(
            `/product/${product.id}`,
            {
                state: { product },
            }
        );
    };

    /*
     * ============================================================
     * FILTER PRODUCTS
     * ============================================================
     */
    const filteredProducts =
        selectedCategory === "ALL"
            ? products
            : products.filter(
                (p) =>
                    p.category.toUpperCase() ===
                    selectedCategory
            );

    return (
        <main className="min-h-screen bg-[#F7F5F1] text-[#171311]">
            <Navbar />

            {/* =====================================================
                CART NOTIFICATION
            ===================================================== */}
            {cartNotification.show && (
                <div
                    className="
                        fixed
                        right-5
                        top-24
                        z-[9999]
                        w-[min(380px,calc(100vw-40px))]
                        overflow-hidden
                        rounded-2xl
                        border
                        border-[#D8D0C4]
                        bg-[#F7F4EF]
                        shadow-[0_24px_70px_rgba(23,19,17,0.18)]
                        animate-[elaraCartIn_0.35s_ease-out]
                    "
                >
                    <div className="flex items-center gap-4 px-5 py-4">
                        <div
                            className={`
                                flex
                                h-11
                                w-11
                                shrink-0
                                items-center
                                justify-center
                                rounded-full
                                ${cartNotification.type ===
                                    "success"
                                    ? "bg-[#292722] text-[#F7F4EF]"
                                    : "bg-[#8C5148] text-white"
                                }
                            `}
                        >
                            {cartNotification.type ===
                                "success" ? (
                                <ShoppingBag
                                    className="h-5 w-5"
                                    strokeWidth={1.5}
                                />
                            ) : (
                                <span className="text-lg">
                                    !
                                </span>
                            )}
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="text-[8px] font-medium uppercase tracking-[0.3em] text-[#8C7A5B]">
                                ELARA
                            </p>

                            <p className="mt-1 font-serif text-[17px] leading-tight text-[#1A1917]">
                                {
                                    cartNotification.message
                                }
                            </p>

                            {cartNotification.productName && (
                                <p className="mt-1 truncate text-[10px] font-light text-[#6B655F]">
                                    {
                                        cartNotification.productName
                                    }
                                </p>
                            )}
                        </div>

                        {cartNotification.type ===
                            "success" && (
                                <Link
                                    to="/cart"
                                    className="
                                    shrink-0
                                    text-[8px]
                                    font-medium
                                    uppercase
                                    tracking-[0.2em]
                                    text-[#1A1917]
                                    transition-colors
                                    hover:text-[#8C7A5B]
                                "
                                >
                                    VIEW
                                </Link>
                            )}
                    </div>

                    <div className="h-[2px] w-full bg-[#E6DED3]">
                        <div
                            className="
                                h-full
                                w-full
                                bg-[#A38D64]
                                origin-left
                                animate-[elaraCartProgress_2.5s_linear_forwards]
                            "
                        />
                    </div>
                </div>
            )}

            {/* =====================================================
                HERO SECTION
            ===================================================== */}
            <section className="relative overflow-hidden border-b border-[#E3DDD3] bg-[#F7F4EF]">
                <div className="mx-auto max-w-[1450px] px-5 sm:px-8 md:px-10 lg:px-14">
                    <div className="grid min-h-[calc(100vh-80px)] grid-cols-1 items-center gap-10 py-10 md:py-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14 lg:py-14">
                        <div className="z-10 flex flex-col justify-center">
                            <div className="mb-6 flex items-center gap-3">
                                <span className="h-px w-7 bg-[#A38D64]" />

                                <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#6B655F]">
                                    ELARA · HOUSE OF
                                    FRAGRANCE
                                </span>
                            </div>

                            <h1
                                className="text-[#1A1917]"
                                style={{
                                    fontFamily:
                                        "'Cormorant Garamond', Georgia, serif",
                                    fontSize:
                                        "clamp(48px, 5.2vw, 76px)",
                                    fontWeight: 400,
                                    lineHeight: 0.92,
                                    letterSpacing:
                                        "-0.02em",
                                }}
                            >
                                Timeless{" "}
                                <span
                                    className="italic text-[#7A7267]"
                                    style={{
                                        fontWeight: 300,
                                    }}
                                >
                                    atmosphere.
                                </span>
                            </h1>

                            <p className="mt-8 max-w-[360px] text-[12px] font-light leading-[1.85] text-[#59534E] md:text-sm">
                                Hand-poured luxury candles
                                created for quiet spaces,
                                intimate rituals, and
                                interiors with character.
                            </p>

                            <a
                                href="#shop"
                                className="group mt-9 inline-flex w-fit items-center gap-3.5 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#1A1917]"
                            >
                                <span className="border-b border-[#A38D64] pb-2 transition-colors duration-300 group-hover:border-[#1A1917]">
                                    Explore Collection
                                </span>

                                <ArrowUpRight className="h-3.5 w-3.5 text-[#A38D64] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                        </div>

                        <div className="relative flex w-full items-center justify-end">
                            <div className="relative h-[52vh] min-h-[390px] max-h-[600px] w-full overflow-hidden rounded-2xl shadow-sm sm:h-[57vh] lg:h-[72vh]">
                                <img
                                    src="/candles/candle-12.jpg"
                                    alt="Elara candle"
                                    className="h-full w-full object-cover"
                                />

                                <span className="absolute bottom-5 right-5 rounded-md bg-black/40 px-3 py-1 text-[8px] font-light uppercase tracking-[0.3em] text-white/90 backdrop-blur-md">
                                    ELARA · 01
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                FEATURES BAR
            ===================================================== */}
            <div className="w-full border-y border-[#E3DDD3] bg-[#EFEAE2] px-6 py-14 text-[#2C2A29] sm:px-10 sm:py-16 lg:px-16">
                <div className="mx-auto max-w-[1450px]">
                    <div className="grid grid-cols-1 gap-8 divide-y divide-[#DED7CE] text-center md:grid-cols-2 md:divide-y-0 md:divide-x lg:grid-cols-4 lg:gap-12 md:text-left">
                        <div className="flex flex-col justify-center pt-6 md:pl-6 md:pt-0 first:md:pl-0">
                            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1A1917]">
                                FREE DELIVERY
                            </span>

                            <span className="mt-2 text-xs font-light text-[#59534E]">
                                On orders over 1,000 EGP
                            </span>
                        </div>

                        <div className="flex flex-col justify-center pt-6 md:pl-6 md:pt-0">
                            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1A1917]">
                                HAND POURED
                            </span>

                            <span className="mt-2 text-xs font-light text-[#59534E]">
                                Made carefully by hand
                            </span>
                        </div>

                        <div className="flex flex-col justify-center pt-6 md:pl-6 md:pt-0">
                            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1A1917]">
                                PREMIUM WAX
                            </span>

                            <span className="mt-2 text-xs font-light text-[#59534E]">
                                Carefully selected
                                materials
                            </span>
                        </div>

                        <div className="flex flex-col justify-center pt-6 md:pl-6 md:pt-0">
                            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1A1917]">
                                LONG LASTING SCENT
                            </span>

                            <span className="mt-2 text-xs font-light text-[#59534E]">
                                Fragrance that stays
                                with you
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* =====================================================
                PRODUCTS SECTION
            ===================================================== */}
            <section
                id="shop"
                className="mx-auto max-w-[1450px] bg-[#F7F4EF] px-5 py-16 text-[#171311] sm:px-8 md:px-10 md:py-24 lg:px-14"
            >
                <div className="mb-10 flex flex-col items-start justify-between gap-6 border-b border-[#E3DDD3] pb-6 md:flex-row md:items-center">
                    <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6B655F]">
                        {loading
                            ? "Loading Fragrances"
                            : `Showing ${filteredProducts.length} Fragrances`}
                    </span>

                    <div className="flex flex-wrap gap-2.5">
                        {[
                            "ALL",
                            "SCENTED",
                            "SIGNATURE",
                            "MINIMAL",
                        ].map((cat) => (
                            <button
                                key={cat}
                                onClick={() =>
                                    setSelectedCategory(
                                        cat
                                    )
                                }
                                className={`rounded-full px-5 py-2 text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${selectedCategory ===
                                        cat
                                        ? "bg-[#1A1917] text-white shadow-sm"
                                        : "bg-[#EFEAE2] text-[#59534E] hover:bg-[#1A1917] hover:text-white"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex min-h-[300px] items-center justify-center">
                        <p className="text-[10px] uppercase tracking-[0.3em] text-[#6B655F]">
                            Loading ELARA...
                        </p>
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="flex min-h-[300px] items-center justify-center">
                        <div className="text-center">
                            <p className="text-sm text-[#59534E]">
                                {error}
                            </p>

                            <button
                                type="button"
                                onClick={() =>
                                    window.location.reload()
                                }
                                className="mt-5 border-b border-[#A38D64] pb-1 text-[9px] uppercase tracking-[0.25em] text-[#1A1917]"
                            >
                                Try Again
                            </button>
                        </div>
                    </div>
                )}

                {/* Products */}
                {!loading && !error && (
                    <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filteredProducts.map(
                            (product) => {
                                const liked =
                                    wishlist.includes(
                                        product.id
                                    );

                                const isAdding =
                                    addingToCart ===
                                    product.id;

                                return (
                                    <article
                                        key={
                                            product.id
                                        }
                                        onClick={() =>
                                            handleProductClick(
                                                product
                                            )
                                        }
                                        className="group flex min-w-0 cursor-pointer flex-col"
                                    >
                                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#E3DDD3] bg-[#EFEAE2] p-2 shadow-sm transition-all duration-300 group-hover:border-[#A38D64]/60">
                                            <img
                                                src={
                                                    product.image
                                                }
                                                alt={
                                                    product.name
                                                }
                                                loading="lazy"
                                                className="h-full w-full rounded-xl object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                                onError={(
                                                    event
                                                ) => {
                                                    const image =
                                                        event.currentTarget;

                                                    if (
                                                        image
                                                            .dataset
                                                            .fallbackUsed !==
                                                        "true"
                                                    ) {
                                                        image.dataset.fallbackUsed =
                                                            "true";

                                                        if (
                                                            product.fallback
                                                        ) {
                                                            image.src =
                                                                product.fallback;
                                                        }
                                                    }
                                                }}
                                            />

                                            {product.badge && (
                                                <span className="absolute left-5 top-5 z-10 rounded-full border border-[#E3DDD3] bg-[#F7F4EF]/90 px-3 py-1.5 text-[8px] font-medium uppercase tracking-[0.2em] text-[#1A1917] backdrop-blur-md">
                                                    {
                                                        product.badge
                                                    }
                                                </span>
                                            )}

                                            {/* WISHLIST */}
                                            <button
                                                type="button"
                                                aria-label={
                                                    liked
                                                        ? "Remove from wishlist"
                                                        : "Add to wishlist"
                                                }
                                                onClick={(
                                                    e
                                                ) => {
                                                    e.stopPropagation();

                                                    toggleWishlist(
                                                        product.id
                                                    );
                                                }}
                                                className={`absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ${liked
                                                        ? "bg-[#1A1917] text-[#A38D64] shadow-md"
                                                        : "bg-white/90 text-[#1A1917] hover:bg-[#1A1917] hover:text-white"
                                                    }`}
                                            >
                                                <Heart
                                                    className={`h-4 w-4 ${liked
                                                            ? "fill-current"
                                                            : ""
                                                        }`}
                                                />
                                            </button>

                                            {/* QUICK ADD */}
                                            <div className="absolute inset-x-5 bottom-5 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                                <button
                                                    type="button"
                                                    disabled={
                                                        isAdding
                                                    }
                                                    onClick={(
                                                        e
                                                    ) => {
                                                        e.stopPropagation();

                                                        toggleCart(
                                                            product.id
                                                        );
                                                    }}
                                                    className={`
                                                        flex
                                                        h-11
                                                        w-full
                                                        items-center
                                                        justify-center
                                                        gap-2
                                                        rounded-xl
                                                        border
                                                        border-[#E3DDD3]
                                                        text-[10px]
                                                        font-medium
                                                        uppercase
                                                        tracking-[0.2em]
                                                        shadow-lg
                                                        backdrop-blur-md
                                                        transition-all
                                                        ${isAdding
                                                            ? "cursor-wait bg-[#292722] text-[#F7F4EF]"
                                                            : "bg-white text-[#1A1917] hover:bg-[#1A1917] hover:text-white"
                                                        }
                                                    `}
                                                >
                                                    {isAdding ? (
                                                        <>
                                                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#F7F4EF]/30 border-t-[#F7F4EF]" />

                                                            Adding...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <ShoppingBag className="h-4 w-4" />

                                                            Quick Add
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex flex-grow flex-col px-1">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="min-w-0">
                                                    <span className="text-[9px] font-medium uppercase tracking-[0.25em] text-[#8C7A5B]">
                                                        {
                                                            product.category
                                                        }
                                                    </span>

                                                    <h2 className="mt-1 truncate font-serif text-lg font-normal text-[#1A1917]">
                                                        {
                                                            product.name
                                                        }
                                                    </h2>
                                                </div>

                                                <span className="shrink-0 text-sm font-medium text-[#1A1917]">
                                                    {product.price.toLocaleString(
                                                        "en-EG"
                                                    )}{" "}
                                                    EGP
                                                </span>
                                            </div>

                                            <p className="mt-1 text-xs font-light text-[#59534E]">
                                                {
                                                    product.scent
                                                }
                                            </p>
                                        </div>
                                    </article>
                                );
                            }
                        )}
                    </div>
                )}
            </section>

            {/* =====================================================
                CRAFTSMANSHIP SECTION
            ===================================================== */}
            <section className="border-t border-[#E3DDD3] bg-[#EFEAE2] py-20 text-[#2C2A29] lg:py-28">
                <div className="mx-auto max-w-[1450px] px-5 sm:px-8 md:px-10 lg:px-14">
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-3 lg:gap-16">
                        <div className="flex flex-col">
                            <span className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8C7A5B]">
                                ARTISANAL CRAFT
                            </span>

                            <h3 className="font-serif text-3xl font-light leading-snug text-[#1A1917] md:text-4xl">
                                Pure ingredients,
                                <br />
                                <span className="italic text-[#59534E]">
                                    conscious
                                    burning.
                                </span>
                            </h3>

                            <p className="mt-4 text-xs font-light leading-relaxed text-[#59534E]">
                                Every candle is
                                meticulously poured by
                                hand using sustainable
                                plant wax and lead-free
                                cotton wicks, ensuring a
                                clean, long-lasting
                                ambiance.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-6 border-y border-[#DED7CE] py-10 lg:border-x lg:border-y-0 lg:px-12 lg:py-0">
                            <div>
                                <span className="mb-1 block font-serif text-3xl text-[#1A1917]">
                                    100%
                                </span>

                                <span className="text-[10px] uppercase tracking-[0.2em] text-[#59534E]">
                                    Natural Soy Wax
                                </span>
                            </div>

                            <div>
                                <span className="mb-1 block font-serif text-3xl text-[#1A1917]">
                                    60h+
                                </span>

                                <span className="text-[10px] uppercase tracking-[0.2em] text-[#59534E]">
                                    Clean Burn Time
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col items-start justify-center lg:items-end">
                            <p className="mb-6 max-w-[280px] text-xs font-light text-[#59534E] lg:text-right">
                                Designed to elevate
                                your daily environment
                                into a sanctuary of
                                peace and refined
                                scents.
                            </p>

                            <a
                                href="#shop"
                                className="group inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#1A1917]"
                            >
                                <span className="border-b border-[#8C7A5B] pb-1 transition-colors group-hover:border-[#1A1917]">
                                    Discover The Process
                                </span>

                                <ArrowUpRight className="h-3.5 w-3.5 text-[#8C7A5B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                FOOTER
            ===================================================== */}
            <footer className="w-full overflow-hidden bg-[#292722] text-[#F1EEE8]">
                <div className="mx-auto max-w-[1280px] px-[25px] pb-0 pt-[55px] md:px-[45px] md:pt-[65px] lg:px-[70px] lg:pt-[75px]">
                    <div className="grid grid-cols-1 gap-[45px] pb-[50px] md:grid-cols-[1.3fr_0.7fr_0.7fr] md:gap-[30px]">
                        <div className="max-w-[380px]">
                            <h2 className="m-0 font-serif text-[30px] font-light tracking-[0.20em] text-[#F1EEE8] md:text-[34px]">
                                ELARA
                            </h2>

                            <p className="m-0 mt-[17px] max-w-[330px] font-sans text-[10px] font-light leading-[1.8] text-[#B9B3AA] md:text-[11px]">
                                Hand-poured candles made
                                to bring warmth,
                                atmosphere, and quiet
                                beauty into everyday
                                moments.
                            </p>
                        </div>

                        <div>
                            <p className="m-0 mb-[18px] font-sans text-[8px] font-semibold uppercase tracking-[0.28em] text-[#D7D0C7]">
                                EXPLORE
                            </p>

                            <div className="flex flex-col gap-[11px]">
                                <Link
                                    to="/"
                                    className="font-sans text-[9px] tracking-[0.10em] text-[#AFA9A1] transition-colors duration-300 hover:text-white"
                                >
                                    HOME
                                </Link>

                                <Link
                                    to="/shop"
                                    className="font-sans text-[9px] tracking-[0.10em] text-[#AFA9A1] transition-colors duration-300 hover:text-white"
                                >
                                    SHOP
                                </Link>

                                <Link
                                    to="/our-fragrances"
                                    className="font-sans text-[9px] tracking-[0.10em] text-[#AFA9A1] transition-colors duration-300 hover:text-white"
                                >
                                    ELARA ESSENCE
                                </Link>

                                <Link
                                    to="/about#story"
                                    className="font-sans text-[9px] tracking-[0.10em] text-[#AFA9A1] transition-colors duration-300 hover:text-white"
                                >
                                    OUR STORY
                                </Link>
                            </div>
                        </div>

                        <div>
                            <p className="m-0 mb-[18px] font-sans text-[8px] font-semibold uppercase tracking-[0.28em] text-[#D7D0C7]">
                                INFORMATION
                            </p>

                            <div className="flex flex-col gap-[11px]">
                                <Link
                                    to="/"
                                    className="font-sans text-[9px] tracking-[0.10em] text-[#AFA9A1] transition-colors duration-300 hover:text-white"
                                >
                                    REVIEWS
                                </Link>

                                <Link
                                    to="/faq"
                                    className="font-sans text-[9px] tracking-[0.10em] text-[#AFA9A1] transition-colors duration-300 hover:text-white"
                                >
                                    FAQ
                                </Link>

                                <Link
                                    to="/contact"
                                    className="font-sans text-[9px] tracking-[0.10em] text-[#AFA9A1] transition-colors duration-300 hover:text-white"
                                >
                                    CONTACT
                                </Link>

                                <Link
                                    to="/"
                                    className="font-sans text-[9px] tracking-[0.10em] text-[#AFA9A1] transition-colors duration-300 hover:text-white"
                                >
                                    NEWSLETTER
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="h-[1px] w-full bg-[#4A4742]" />

                    <div className="flex min-h-[65px] flex-col items-center justify-between gap-[15px] py-[20px] md:flex-row">
                        <p className="m-0 font-sans text-[7px] uppercase tracking-[0.12em] text-[#88827A]">
                            © 2026 ELARA. ALL RIGHTS
                            RESERVED.
                        </p>

                        <p className="m-0 font-sans text-[7px] uppercase tracking-[0.24em] text-[#88827A]">
                            MADE FOR THE MOMENTS THAT
                            MATTER
                        </p>

                        <a
                            href="#shop"
                            className="font-sans text-[7px] uppercase tracking-[0.18em] text-[#B9B3AA] transition-colors duration-300 hover:text-white"
                        >
                            BACK TO TOP
                        </a>
                    </div>
                </div>
            </footer>

            {/* =====================================================
                SMALL LOCAL ANIMATIONS
            ===================================================== */}
            <style>
                {`
                    @keyframes elaraCartIn {
                        0% {
                            opacity: 0;
                            transform: translateX(24px) translateY(-8px);
                        }

                        100% {
                            opacity: 1;
                            transform: translateX(0) translateY(0);
                        }
                    }

                    @keyframes elaraCartProgress {
                        0% {
                            transform: scaleX(1);
                        }

                        100% {
                            transform: scaleX(0);
                        }
                    }
                `}
            </style>
        </main>
    );
}

