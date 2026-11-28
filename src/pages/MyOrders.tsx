import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Package,
    ArrowLeft,
    Search,
    UserRound,
    ShoppingCart,
    Menu,
    Heart,
    Clock,
    CheckCircle2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { apiFetch, getToken } from "../lib/api";

// قائمة المنتجات لمعرفة تفاصيل المنتجات الموجودة جوه الطلب بالـ ID
const allProducts = [
    { id: 1, name: "Rose Veil", price: 750, image: "https://cdn.shopify.com/s/files/1/0581/2358/3627/products/22-04-LITBYDREW-BEIGE-SINGLE-WICK-2048px.jpg?v=1672257465" },
    { id: 2, name: "Maison Blanc", price: 820, image: "https://rowenhomes.com/cdn/shop/files/retreat-luxury-white-ceramic-lidded-scented-candle-geranium-orange-lavender-ylang-ylang-fragrance-heaven-scent-677091.jpg?v=1742837406&width=600" },
    { id: 3, name: "Lumière", price: 940, image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_opt_1/e6366b138207425.6218b5325994c.jpg" },
    { id: 4, name: "Ivory House", price: 880, image: "https://static.wixstatic.com/media/b4c2aa_39255adc14254a23a7788ea3360807b4~mv2.jpg/v1/fit/w_500%2Ch_500%2Cq_90/file.jpg" },
    { id: 5, name: "Amber No. 05", price: 890, image: "https://static.wixstatic.com/media/60cdf6_5fe366ddbb8844b0a3e1474fa9439a06~mv2.png/v1/fill/w_980%2Ch_1470%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/60cdf6_5fe366ddbb8844b0a3e1474fa9439a06~mv2.png" },
    { id: 6, name: "Soft Smoke", price: 960, image: "https://i.pinimg.com/originals/3d/09/80/3d09808242c08ad6a5a2ae358998adfc.jpg" },
    { id: 7, name: "Pure Form", price: 720, image: "https://www.candletown.net/cdn/shop/files/scented-candle-off.png?v=1760507102" },
    { id: 8, name: "Golden Hour", price: 990, image: "https://mayumigoods.com/cdn/shop/products/mattesandvessel_800e657f-be83-425d-99ce-d40c6dbb7704.png?v=1748136765" },
    { id: 9, name: "Maison Rose", price: 850, image: "https://wa-no-kaori-incense.com/cdn/shop/collections/ChatGPT_Image_2026_5_11_14_25_53.png?v=1778477251" },
    { id: 10, name: "Éclat", price: 910, image: "https://s.alicdn.com/@sc04/kf/H774e5559c1c84472b84934bb98d0e3efU/Luxury-White-Matte-Ceramic-Candle-Jar-Customized-Brushed-Gold-Metal-Lid-High-end-Porcelain-Scented-Candle-Vessel-for-Home-Decor.jpg" },
    { id: 11, name: "Velvet Amber", price: 1050, image: "https://m.media-amazon.com/images/I/41CACaz7q9L._AC_US750_.jpg" },
    { id: 12, name: "Calme", price: 790, image: "https://rowenhomes.com/cdn/shop/files/retreat-luxury-white-ceramic-lidded-scented-candle-geranium-orange-lavender-ylang-ylang-fragrance-heaven-scent-677091.jpg?v=1742837406&width=600" },
];

export default function MyOrders() {
    const navigate = useNavigate();
    const [mobileMenu, setMobileMenu] = useState(false);
    const [orders, setOrders] = useState<any[]>([]);
    const [wishlistCount, setWishlistCount] = useState(0);
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        if (!getToken()) {
            navigate('/auth');
            return;
        }
        apiFetch('/orders')
            .then(async (res) => {
                if (res.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/auth');
                    return;
                }
                const data = await res.json();
                setOrders(Array.isArray(data.orders) ? data.orders : []);
            })
            .catch(() => setOrders([]));

        const savedWishlist = localStorage.getItem('elara_wishlist');
        if (savedWishlist) setWishlistCount(JSON.parse(savedWishlist).length);

        const savedCart = localStorage.getItem('elara_cart');
        if (savedCart) setCartCount(JSON.parse(savedCart).length);
    }, [navigate]);

    return (
        <main className="min-h-screen bg-[#F7F4EF] text-[#171311] flex flex-col justify-between">
            <Navbar />

            {/* ORDERS CONTENT */}
            <div className="max-w-[1000px] mx-auto w-full px-5 sm:px-8 py-12 flex-grow">
                <button
                    onClick={() => navigate('/shop')}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#6B655F] hover:text-[#1A1917] mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Shop
                </button>

                <h1 className="font-serif text-3xl md:text-4xl text-[#1A1917] mb-8">My Orders</h1>

                {orders.length === 0 ? (
                    <div className="bg-white p-8 sm:p-14 rounded-2xl border border-[#E3DDD3] shadow-sm text-center max-w-xl mx-auto">
                        <div className="w-16 h-16 bg-[#F7F4EF] text-[#8C7A5B] rounded-full flex items-center justify-center mx-auto mb-4">
                            <Package className="w-7 h-7" />
                        </div>
                        <h2 className="font-serif text-2xl text-[#1A1917] mb-2">No orders placed yet</h2>
                        <p className="text-xs text-[#59534E] max-w-sm mx-auto mb-8 font-light leading-relaxed">
                            When you place orders, they will appear here so you can track their status and items.
                        </p>
                        <Link
                            to="/shop"
                            className="inline-block bg-[#1A1917] text-white px-8 py-3.5 rounded-full text-xs uppercase tracking-widest hover:bg-[#8C7A5B] transition-colors"
                        >
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col gap-6">
                        {orders.map((order) => {
                            return (
                                <div key={order.id} className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E3DDD3] shadow-xs">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#E3DDD3] gap-4">
                                        <div>
                                            <span className="text-[10px] tracking-[0.2em] uppercase text-[#8C7A5B] font-semibold block mb-1">
                                                Order #{order.id}
                                            </span>
                                            <span className="text-xs text-[#59534E]">Placed on {new Date(order.createdAt).toLocaleDateString('en-GB')}</span>
                                        </div>
                                        <div className="flex items-center gap-2 bg-[#F7F4EF] px-4 py-2 rounded-full w-fit">
                                            <Clock className="w-4 h-4 text-[#8C7A5B]" />
                                            <span className="text-xs font-medium uppercase tracking-wider text-[#1A1917]">
                                                {order.status}
                                            </span>
                                        </div>
                                    </div>

                                    {/* تفاصيل المنتجات جوه الطلب */}
                                    <div className="py-6 flex flex-col gap-4 divide-y divide-gray-100">
                                        {order.items.map((it: any) => {
                                            const product = allProducts.find(p => p.name === it.name);
                                            return (
                                                <div key={it.id} className="pt-4 first:pt-0 flex items-center justify-between gap-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#EFEAE2] shrink-0 border border-[#E3DDD3]">
                                                            {product && <img src={product.image} alt={it.name} className="w-full h-full object-cover" />}
                                                        </div>
                                                        <div>
                                                            <h3 className="font-serif text-base text-[#1A1917]">{it.name}</h3>
                                                            <span className="text-xs text-[#59534E] mt-0.5 block">ELARA Fragrance Candle x {it.quantity}</span>
                                                        </div>
                                                    </div>
                                                    <span className="text-sm font-medium text-[#1A1917]">
                                                        {(Number(it.price) * it.quantity).toLocaleString("en-EG")} EGP
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div className="pt-6 border-t border-[#E3DDD3] flex items-center justify-between">
                                        <span className="text-xs uppercase tracking-wider text-[#59534E]">Total Amount</span>
                                        <span className="font-serif text-xl font-medium text-[#1A1917]">
                                            {Number(order.total).toLocaleString("en-EG")} EGP
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* FOOTER */}
            <footer className="w-full bg-[#292722] text-[#F1EEE8] py-8 text-center text-[7px] tracking-[0.2em] uppercase">
                © 2026 ELARA. ALL RIGHTS RESERVED.
            </footer>
        </main>
    );
}
