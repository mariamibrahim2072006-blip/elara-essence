import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    Heart,
    ShoppingBag,
    Trash2,
} from "lucide-react";
import Navbar from "../components/Navbar";

// Same products used in Shop
const allProducts = [
    {
        id: 1,
        name: "Rose Veil",
        category: "SCENTED",
        scent: "Rose · Amber · Vanilla",
        price: 750,
        image:
            "https://cdn.shopify.com/s/files/1/0581/2358/3627/products/22-04-LITBYDREW-BEIGE-SINGLE-WICK-2048px.jpg?v=1672257465",
    },
    {
        id: 2,
        name: "Maison Blanc",
        category: "SCENTED",
        scent: "White Musk · Cotton · Sandalwood",
        price: 820,
        image:
            "https://rowenhomes.com/cdn/shop/files/retreat-luxury-white-ceramic-lidded-scented-candle-geranium-orange-lavender-ylang-ylang-fragrance-heaven-scent-677091.jpg?v=1742837406&width=600",
    },
    {
        id: 3,
        name: "Lumière",
        category: "SIGNATURE",
        scent: "Vanilla · Cashmere · Amber",
        price: 940,
        image:
            "https://mir-s3-cdn-cf.behance.net/project_modules/1400_opt_1/e6366b138207425.6218b5325994c.jpg",
    },
    {
        id: 4,
        name: "Ivory House",
        category: "SIGNATURE",
        scent: "Linen · White Tea · Musk",
        price: 880,
        image:
            "https://static.wixstatic.com/media/b4c2aa_39255adc14254a23a7788ea3360807b4~mv2.jpg/v1/fit/w_500%2Ch_500%2Cq_90/file.jpg",
    },
    {
        id: 5,
        name: "Amber No. 05",
        category: "SCENTED",
        scent: "Amber · Cedar · Tonka",
        price: 890,
        image:
            "https://static.wixstatic.com/media/60cdf6_5fe366ddbb8844b0a3e1474fa9439a06~mv2.png/v1/fill/w_980%2Ch_1470%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/60cdf6_5fe366ddbb8844b0a3e1474fa9439a06~mv2.png",
    },
    {
        id: 6,
        name: "Soft Smoke",
        category: "SCENTED",
        scent: "Black Tea · Fig · Cedar",
        price: 960,
        image:
            "https://i.pinimg.com/originals/3d/09/80/3d09808242c08ad6a5a2ae358998adfc.jpg",
    },
    {
        id: 7,
        name: "Pure Form",
        category: "MINIMAL",
        scent: "Unscented · Natural Wax",
        price: 720,
        image:
            "https://www.candletown.net/cdn/shop/files/scented-candle-off.png?v=1760507102",
    },
    {
        id: 8,
        name: "Golden Hour",
        category: "SIGNATURE",
        scent: "Birch · Amber · Fig",
        price: 990,
        image:
            "https://mayumigoods.com/cdn/shop/products/mattesandvessel_800e657f-be83-425d-99ce-d40c6dbb7704.png?v=1748136765",
    },
    {
        id: 9,
        name: "Maison Rose",
        category: "SCENTED",
        scent: "Rosewood · Musk · Vanilla",
        price: 850,
        image:
            "https://wa-no-kaori-incense.com/cdn/shop/collections/ChatGPT_Image_2026_5_11_14_25_53.png?v=1778477251",
    },
    {
        id: 10,
        name: "Éclat",
        category: "MINIMAL",
        scent: "Neroli · White Tea · Musk",
        price: 910,
        image:
            "https://s.alicdn.com/@sc04/kf/H774e5559c1c84472b84934bb98d0e3efU/Luxury-White-Matte-Ceramic-Candle-Jar-Customized-Brushed-Gold-Metal-Lid-High-end-Porcelain-Scented-Candle-Vessel-for-Home-Decor.jpg",
    },
    {
        id: 11,
        name: "Velvet Amber",
        category: "SIGNATURE",
        scent: "Amber · Oud · Vanilla",
        price: 1050,
        image:
            "https://m.media-amazon.com/images/I/41CACaz7q9L._AC_US750_.jpg",
    },
    {
        id: 12,
        name: "Calme",
        category: "MINIMAL",
        scent: "Cashmere · Linen · Musk",
        price: 790,
        image:
            "https://rowenhomes.com/cdn/shop/files/retreat-luxury-white-ceramic-lidded-scented-candle-geranium-orange-lavender-ylang-ylang-fragrance-heaven-scent-677091.jpg?v=1742837406&width=600",
    },
];

export default function Wishlist() {
    const navigate = useNavigate();

    const [wishlistIds, setWishlistIds] = useState<number[]>([]);
    const [removingId, setRemovingId] = useState<number | null>(null);

    // Load wishlist
    useEffect(() => {
        const loadWishlist = () => {
            try {
                const saved = localStorage.getItem("elara_wishlist");

                if (!saved) {
                    setWishlistIds([]);
                    return;
                }

                const parsed = JSON.parse(saved);

                setWishlistIds(
                    Array.isArray(parsed) ? parsed : []
                );
            } catch (error) {
                console.error("Wishlist loading error:", error);
                setWishlistIds([]);
            }
        };

        loadWishlist();

        // Sync wishlist between tabs / components
        window.addEventListener("storage", loadWishlist);
        window.addEventListener(
            "elara_wishlist_updated",
            loadWishlist
        );

        return () => {
            window.removeEventListener("storage", loadWishlist);
            window.removeEventListener(
                "elara_wishlist_updated",
                loadWishlist
            );
        };
    }, []);

    // Remove item
    const removeFromWishlist = (id: number) => {
        setRemovingId(id);

        const updated = wishlistIds.filter(
            (itemId) => itemId !== id
        );

        // Update UI immediately
        setWishlistIds(updated);

        // Save
        localStorage.setItem(
            "elara_wishlist",
            JSON.stringify(updated)
        );

        // Tell Navbar immediately
        window.dispatchEvent(
            new CustomEvent("elara_wishlist_updated", {
                detail: {
                    count: updated.length,
                },
            })
        );

        // Small delay for smooth removal animation
        window.setTimeout(() => {
            setRemovingId(null);
        }, 250);
    };

    const favoriteProducts = allProducts.filter((product) =>
        wishlistIds.includes(product.id)
    );

    return (
        <main className="min-h-screen bg-[#F7F4EF] text-[#171311]">
            <Navbar />

            {/* HERO / HEADER */}
            <section className="border-b border-[#E4DED5] bg-[#F7F4EF]">
                <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-10">

                    {/* Back */}
                    <button
                        onClick={() => navigate("/shop")}
                        className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#777069] hover:text-[#171311] transition-colors"
                    >
                        <ArrowLeft
                            size={14}
                            strokeWidth={1.4}
                            className="group-hover:-translate-x-1 transition-transform"
                        />

                        Continue Shopping
                    </button>

                    <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">

                        <div>
                            <p className="text-[9px] uppercase tracking-[0.3em] text-[#A08B6C] mb-3">
                                Your Selection
                            </p>

                            <h1 className="font-serif text-[38px] sm:text-[48px] lg:text-[54px] leading-[0.95] tracking-[-0.02em] text-[#171311]">
                                Wishlist
                            </h1>
                        </div>

                        {favoriteProducts.length > 0 && (
                            <div className="text-left sm:text-right">
                                <p className="text-[11px] text-[#777069]">
                                    {favoriteProducts.length}{" "}
                                    {favoriteProducts.length === 1
                                        ? "piece"
                                        : "pieces"}{" "}
                                    saved
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* CONTENT */}
            <section className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">

                {favoriteProducts.length === 0 ? (
                    /* EMPTY STATE */
                    <div className="min-h-[55vh] flex items-center justify-center">
                        <div className="w-full max-w-[620px] text-center">

                            <div className="mx-auto mb-7 w-20 h-20 rounded-full border border-[#DDD5CA] bg-[#EFEAE2] flex items-center justify-center">
                                <Heart
                                    size={29}
                                    strokeWidth={1.2}
                                    className="text-[#9B8563]"
                                />
                            </div>

                            <p className="text-[9px] uppercase tracking-[0.3em] text-[#A08B6C] mb-4">
                                Nothing saved yet
                            </p>

                            <h2 className="font-serif text-[32px] sm:text-[40px] leading-tight text-[#171311]">
                                Your wishlist is waiting.
                            </h2>

                            <p className="mt-4 max-w-md mx-auto text-[12px] leading-6 text-[#777069]">
                                Discover fragrances and sculptural
                                candles you love, then save them here
                                for later.
                            </p>

                            <Link
                                to="/shop"
                                className="group mt-8 inline-flex items-center gap-3 bg-[#171311] text-white px-7 py-3.5 text-[10px] uppercase tracking-[0.2em] hover:bg-[#8C7A5B] transition-colors"
                            >
                                Explore Collection

                                <ArrowRight
                                    size={14}
                                    strokeWidth={1.4}
                                    className="group-hover:translate-x-1 transition-transform"
                                />
                            </Link>
                        </div>
                    </div>
                ) : (
                    <>
                        {/* TOP LINE */}
                        <div className="flex items-center justify-between border-b border-[#DED7CE] pb-4 mb-7">
                            <p className="text-[9px] uppercase tracking-[0.25em] text-[#777069]">
                                Saved fragrances
                            </p>

                            <p className="text-[10px] text-[#9A938C]">
                                {favoriteProducts.length
                                    .toString()
                                    .padStart(2, "0")}
                            </p>
                        </div>

                        {/* PRODUCTS */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10">
                            {favoriteProducts.map((product) => (
                                <article
                                    key={product.id}
                                    className={`group transition-all duration-300 ${removingId === product.id
                                            ? "opacity-0 scale-[0.97] -translate-y-1"
                                            : "opacity-100 scale-100"
                                        }`}
                                >
                                    {/* IMAGE */}
                                    <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE4DB]">

                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                                        />

                                        {/* IMAGE OVERLAY */}
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.03] transition-colors duration-500" />

                                        {/* CATEGORY */}
                                        <div className="absolute left-4 top-4">
                                            <span className="bg-[#F7F4EF]/95 px-3 py-1.5 text-[8px] uppercase tracking-[0.2em] text-[#6D655D]">
                                                {product.category}
                                            </span>
                                        </div>

                                        {/* REMOVE */}
                                        <button
                                            onClick={() =>
                                                removeFromWishlist(
                                                    product.id
                                                )
                                            }
                                            disabled={
                                                removingId !== null
                                            }
                                            aria-label={`Remove ${product.name} from wishlist`}
                                            className="absolute right-4 top-4 w-9 h-9 flex items-center justify-center bg-[#F7F4EF]/95 text-[#5F5953] hover:bg-[#171311] hover:text-white transition-all duration-200 disabled:opacity-50"
                                        >
                                            <Trash2
                                                size={15}
                                                strokeWidth={1.35}
                                            />
                                        </button>

                                        {/* VIEW BUTTON */}
                                        <button
                                            onClick={() =>
                                                navigate(
                                                    `/product/${product.id}`,
                                                    {
                                                        state: {
                                                            product,
                                                        },
                                                    }
                                                )
                                            }
                                            className="absolute left-4 right-4 bottom-4 h-11 bg-[#F7F4EF] text-[#171311] text-[9px] uppercase tracking-[0.2em] opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
                                        >
                                            View Product

                                            <ArrowRight
                                                size={13}
                                                strokeWidth={1.4}
                                            />
                                        </button>
                                    </div>

                                    {/* INFO */}
                                    <div className="pt-4">

                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <p className="text-[9px] uppercase tracking-[0.2em] text-[#A08B6C] mb-1.5">
                                                    {product.category}
                                                </p>

                                                <h2 className="font-serif text-[20px] leading-tight text-[#171311]">
                                                    {product.name}
                                                </h2>

                                                <p className="mt-1.5 text-[10px] text-[#827A73]">
                                                    {product.scent}
                                                </p>
                                            </div>

                                            <p className="text-[11px] whitespace-nowrap text-[#171311] pt-1">
                                                {product.price} EGP
                                            </p>
                                        </div>

                                        {/* MOBILE / ALWAYS VISIBLE ACTION */}
                                        <button
                                            onClick={() =>
                                                navigate(
                                                    `/product/${product.id}`,
                                                    {
                                                        state: {
                                                            product,
                                                        },
                                                    }
                                                )
                                            }
                                            className="mt-4 sm:hidden w-full h-10 border border-[#D9D1C7] text-[9px] uppercase tracking-[0.18em] text-[#171311] flex items-center justify-center gap-2"
                                        >
                                            <ShoppingBag
                                                size={14}
                                                strokeWidth={1.3}
                                            />

                                            View Product
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </>
                )}
            </section>

            {/* FOOTER */}
            <footer className="border-t border-[#DED7CE] bg-[#292722] text-[#F1EEE8]">
                <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-7 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <span className="font-serif text-[15px] tracking-[0.18em]">
                        ELARA
                    </span>

                    <span className="text-[7px] tracking-[0.25em] uppercase text-[#A9A39B]">
                        © 2026 ELARA. ALL RIGHTS RESERVED.
                    </span>
                </div>
            </footer>
        </main>
    );
}