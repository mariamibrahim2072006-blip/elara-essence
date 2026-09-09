import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    UserRound,
    ShoppingCart,
    Menu,
    Heart,
    X,
} from "lucide-react";
import { apiFetch, getToken } from "../lib/api";

export default function Navbar() {
    const [mobileMenu, setMobileMenu] = useState(false);
    const [wishlistCount, setWishlistCount] = useState(0);
    const [cartCount, setCartCount] = useState(0);

    // =========================
    // WISHLIST COUNT
    // =========================
    const updateWishlistCount = useCallback(() => {
        try {
            const savedWishlist =
                localStorage.getItem("elara_wishlist");

            if (!savedWishlist) {
                setWishlistCount(0);
                return;
            }

            const wishlist = JSON.parse(savedWishlist);

            setWishlistCount(
                Array.isArray(wishlist)
                    ? wishlist.length
                    : 0
            );
        } catch (error) {
            console.error(
                "Wishlist count error:",
                error
            );

            setWishlistCount(0);
        }
    }, []);

    // =========================
    // CART COUNT
    // =========================
    const updateCartCount = useCallback(
        async (event?: Event) => {
            try {
                // First: use count sent by the event
                if (event) {
                    const customEvent =
                        event as CustomEvent<{
                            count?: number;
                        }>;

                    if (
                        typeof customEvent.detail?.count ===
                        "number"
                    ) {
                        setCartCount(
                            customEvent.detail.count
                        );
                        return;
                    }
                }

                // No count was sent -> get the real cart
                // from the backend.
                if (!getToken()) {
                    setCartCount(0);
                    return;
                }

                const response =
                    await apiFetch("/cart");

                if (!response.ok) {
                    return;
                }

                const data =
                    await response.json();

                /*
                 * Support the common response shapes
                 * used by the ELARA backend.
                 */

                let count = 0;

                if (
                    typeof data?.cart?.itemCount ===
                    "number"
                ) {
                    count =
                        data.cart.itemCount;
                } else if (
                    typeof data?.cart?.count ===
                    "number"
                ) {
                    count =
                        data.cart.count;
                } else if (
                    typeof data?.cartCount ===
                    "number"
                ) {
                    count = data.cartCount;
                } else if (
                    typeof data?.count ===
                    "number"
                ) {
                    count = data.count;
                } else if (
                    Array.isArray(data?.cart?.items)
                ) {
                    count =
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
                    Array.isArray(data?.items)
                ) {
                    count =
                        data.items.reduce(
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
                }

                setCartCount(count);
            } catch (error) {
                console.error(
                    "Cart count error:",
                    error
                );
            }
        },
        []
    );

    // =========================
    // INITIAL + LIVE SYNC
    // =========================
    useEffect(() => {
        // Initial values
        updateWishlistCount();
        updateCartCount();

        // Wishlist updates
        window.addEventListener(
            "storage",
            updateWishlistCount
        );

        window.addEventListener(
            "elara_wishlist_updated",
            updateWishlistCount
        );

        // Cart updates
        window.addEventListener(
            "elara_cart_updated",
            updateCartCount
        );

        return () => {
            window.removeEventListener(
                "storage",
                updateWishlistCount
            );

            window.removeEventListener(
                "elara_wishlist_updated",
                updateWishlistCount
            );

            window.removeEventListener(
                "elara_cart_updated",
                updateCartCount
            );
        };
    }, [
        updateWishlistCount,
        updateCartCount,
    ]);

    const closeMobileMenu = () => {
        setMobileMenu(false);
    };

    // =========================
    // ACCOUNT ROUTE
    // =========================
    const accountRoute = getToken()
        ? "/my-orders"
        : "/auth";

    return (
        <header className="fixed top-0 left-0 z-[9999] w-full bg-white text-black border-b border-[#EDEAE5]">

            <div className="max-w-[1500px] mx-auto px-5 sm:px-7 lg:px-10 h-[72px] flex items-center justify-between">

                {/* LOGO */}
                <Link
                    to="/"
                    onClick={closeMobileMenu}
                    className="text-[18px] sm:text-[19px] tracking-[0.28em] font-serif font-medium leading-none"
                >
                    ELARA
                </Link>

                {/* DESKTOP NAV */}
                <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-[10px] lg:text-[11px] uppercase tracking-[0.18em] text-[#292722]">

                    <Link
                        to="/"
                        className="relative py-2 hover:opacity-50 transition-opacity duration-200"
                    >
                        Home
                    </Link>

                    <Link
                        to="/shop"
                        className="relative py-2 hover:opacity-50 transition-opacity duration-200"
                    >
                        Shop
                    </Link>

                    <Link
                        to="/our-fragrances"
                        className="relative py-2 hover:opacity-50 transition-opacity duration-200"
                    >
                        Our Fragrances
                    </Link>

                    <Link
                        to="/about"
                        className="relative py-2 hover:opacity-50 transition-opacity duration-200"
                    >
                        About
                    </Link>

                    <Link
                        to="/faq"
                        className="relative py-2 hover:opacity-50 transition-opacity duration-200"
                    >
                        FAQ
                    </Link>

                </nav>

                {/* ACTIONS */}
                <div className="flex items-center gap-4 sm:gap-5">

                    {/* SEARCH */}
                    <button
                        type="button"
                        className="hidden md:flex items-center justify-center hover:opacity-50 transition-opacity duration-200"
                        aria-label="Search"
                    >
                        <Search
                            size={17}
                            strokeWidth={1.4}
                        />
                    </button>

                    {/* ACCOUNT */}
                    <Link
                        to={accountRoute}
                        className="hidden md:flex items-center justify-center hover:opacity-50 transition-opacity duration-200"
                        aria-label="Account"
                    >
                        <UserRound
                            size={17}
                            strokeWidth={1.4}
                        />
                    </Link>

                    {/* WISHLIST */}
                    <Link
                        to="/wishlist"
                        onClick={closeMobileMenu}
                        className="relative flex items-center justify-center hover:opacity-50 transition-opacity duration-200"
                        aria-label="Wishlist"
                    >
                        <Heart
                            size={18}
                            strokeWidth={1.4}
                        />

                        {wishlistCount > 0 && (
                            <span className="absolute -top-[7px] -right-[7px] min-w-[15px] h-[15px] px-[3px] rounded-full bg-[#1A1917] text-white text-[8px] leading-none flex items-center justify-center">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    {/* CART */}
                    <Link
                        to="/cart"
                        onClick={closeMobileMenu}
                        className="relative flex items-center justify-center hover:opacity-50 transition-opacity duration-200"
                        aria-label="Cart"
                    >
                        <ShoppingCart
                            size={18}
                            strokeWidth={1.4}
                        />

                        {cartCount > 0 && (
                            <span className="absolute -top-[7px] -right-[7px] min-w-[15px] h-[15px] px-[3px] rounded-full bg-[#1A1917] text-white text-[8px] leading-none flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {/* MOBILE MENU */}
                    <button
                        type="button"
                        onClick={() =>
                            setMobileMenu(
                                (prev) => !prev
                            )
                        }
                        className="md:hidden flex items-center justify-center hover:opacity-50 transition-opacity duration-200"
                        aria-label={
                            mobileMenu
                                ? "Close menu"
                                : "Open menu"
                        }
                    >
                        {mobileMenu ? (
                            <X
                                size={21}
                                strokeWidth={1.4}
                            />
                        ) : (
                            <Menu
                                size={21}
                                strokeWidth={1.4}
                            />
                        )}
                    </button>

                </div>
            </div>

            {/* MOBILE MENU */}
            {mobileMenu && (
                <div className="md:hidden border-t border-[#EDEAE5] bg-white">

                    <nav className="px-6 py-7 flex flex-col">

                        <Link
                            to="/"
                            onClick={closeMobileMenu}
                            className="py-3 text-[10px] uppercase tracking-[0.2em] text-[#292722] border-b border-[#F0EDE8]"
                        >
                            Home
                        </Link>

                        <Link
                            to="/shop"
                            onClick={closeMobileMenu}
                            className="py-3 text-[10px] uppercase tracking-[0.2em] text-[#292722] border-b border-[#F0EDE8]"
                        >
                            Shop
                        </Link>

                        <Link
                            to="/our-fragrances"
                            onClick={closeMobileMenu}
                            className="py-3 text-[10px] uppercase tracking-[0.2em] text-[#292722] border-b border-[#F0EDE8]"
                        >
                            Our Fragrances
                        </Link>

                        <Link
                            to="/about"
                            onClick={closeMobileMenu}
                            className="py-3 text-[10px] uppercase tracking-[0.2em] text-[#292722] border-b border-[#F0EDE8]"
                        >
                            About
                        </Link>

                        <Link
                            to="/faq"
                            onClick={closeMobileMenu}
                            className="py-3 text-[10px] uppercase tracking-[0.2em] text-[#292722] border-b border-[#F0EDE8]"
                        >
                            FAQ
                        </Link>

                        {/* ACCOUNT / LOGIN */}
                        <Link
                            to={accountRoute}
                            onClick={closeMobileMenu}
                            className="py-3 text-[10px] uppercase tracking-[0.2em] text-[#292722] border-b border-[#F0EDE8]"
                        >
                            {getToken()
                                ? "My Account / Orders"
                                : "Account / Login"}
                        </Link>

                        {/* WISHLIST */}
                        <Link
                            to="/wishlist"
                            onClick={closeMobileMenu}
                            className="py-3 text-[10px] uppercase tracking-[0.2em] text-[#292722] border-b border-[#F0EDE8] flex items-center justify-between"
                        >
                            <span>Wishlist</span>

                            {wishlistCount > 0 && (
                                <span className="text-[9px]">
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>

                        {/* CART */}
                        <Link
                            to="/cart"
                            onClick={closeMobileMenu}
                            className="py-3 text-[10px] uppercase tracking-[0.2em] text-[#292722] border-b border-[#F0EDE8] flex items-center justify-between"
                        >
                            <span>Cart</span>

                            {cartCount > 0 && (
                                <span className="text-[9px]">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {/* MY ORDERS */}
                        <Link
                            to="/my-orders"
                            onClick={closeMobileMenu}
                            className="py-3 text-[10px] uppercase tracking-[0.2em] text-[#292722]"
                        >
                            My Orders
                        </Link>

                    </nav>
                </div>
            )}

        </header>
    );
}