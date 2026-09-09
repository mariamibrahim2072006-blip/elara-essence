
import React, { useEffect, useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import {
    ArrowLeft,
    CheckCircle2,
    ShieldCheck,
    Truck,
    CreditCard,
    Banknote
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { apiFetch, getToken } from '../lib/api';

interface CartProduct {
    id: number;
    name: string;
    price: number | string;
    image: string;
}

interface CartItem {
    id: number;
    productId: number;
    quantity: number;
    product: CartProduct;
}

interface Cart {
    id: number;
    items: CartItem[];
}

export default function Checkout() {
    const navigate = useNavigate();
    const location = useLocation();

    const [cart, setCart] = useState<Cart | null>(null);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [orderId, setOrderId] = useState<number | null>(null);

    // خريطة المحافظات المصرية وكل محافظة يتبعها المدن الخاصة بها فقط
    const governoratesData: { [key: string]: string[] } = {
        'Cairo': ['Nasr City', 'Heliopolis', 'Maadi', 'Zamalek', 'New Cairo', 'Downtown', 'Shobra', 'Mokatam', 'Ain Shams'],
        'Giza': ['6th of October', 'Sheikh Zayed', 'Dokki', 'Mohandessin', 'Haram', 'Faisal', 'Giza City', 'Agouza'],
        'Alexandria': ['Smouha', 'Montaza', 'Gleem', 'San Stefano', 'Sidi Gaber', 'Miami', 'Agami', 'Borg El Arab'],
        'Dakahlia': ['Mansoura', 'Talkha', 'Mit Ghamr', 'Aga', 'Sinbillawin', 'Nabaroh', 'Sherbin', 'Belqas'],
        'Sharqia': ['Zagazig', 'Belbeis', 'Minya El Qamh', 'العاشر من رمضان (10th of Ramadan)', 'Faqus', 'Abu Hammad'],
        'Qaliubiya': ['Benha', 'Shubra El Kheima', 'Qalyub', 'Khanka', 'El Qanater El Khairia', 'Toukh'],
        'Gharbiya': ['Tanta', 'El Mahalla El Kubra', 'Zefta', 'Kafr El Zayat', 'Samanoud', 'Basion'],
        'Monufia': ['Shibin El Kom', 'Menouf', 'Sadat City', 'Ashmoun', 'Quesna', 'Sars El Layan'],
        'Beheira': ['Damanhour', 'Kafr El Dawwar', 'Rashid', 'Edku', 'Abu Hommos', 'Nubaria'],
        'Fayoum': ['Fayoum City', 'Tamiya', 'Sinds', 'Ibsheway', 'Youssef El Seddik'],
        'Beni Suef': ['Beni Suef City', 'Naser', 'Wasta', 'Biba', 'Fashn'],
        'Minya': ['Minya City', 'Mallawi', 'Samalut', 'Bani Mazar', 'Abu Qurqas'],
        'Assiut': ['Assiut City', 'Dairut', 'Manfalut', 'Abnoub', 'Abu Tig'],
        'Sohag': ['Sohag City', 'Gerga', 'Akhmim', 'Tahta', 'Dar El Salam'],
        'Qena': ['Qena City', 'Nag Hammadi', 'Luxor (Historically)', 'Qus', 'Armant', 'Farshut'],
        'Aswan': ['Aswan City', 'Kom Ombo', 'Edfu', 'Daraw', 'Abu Simbel'],
        'Ismailia': ['Ismailia City', 'Fayed', 'Qantara West', 'Qantara East', 'Tell El Kebir'],
        'Suez': ['Suez City', 'El Arbaeen', 'Attaka', 'Ganayen'],
        'Port Said': ['Port Said City', 'Port Fouad'],
        'Damietta': ['Damietta City', 'New Damietta', 'Ras El Bar', 'Faraskour', 'Zarka'],
        'Kafr El Sheikh': ['Kafr El Sheikh City', 'Desouk', 'Fooh', 'Metoubes', 'Bella', 'Baltim'],
        'Matrouh': ['Marsa Matrouh', 'El Alamein', 'El Dabaa', 'Siwa', 'Ras El Hekma'],
        'Red Sea': ['Hurghada', 'Safaga', 'Marsa Alam', 'El Gouna', 'Ras Ghareb', 'Shalatin'],
        'South Sinai': ['Sharm El Sheikh', 'Dahab', 'Nuweiba', 'Taba', 'El Tor'],
        'North Sinai': ['Arish', 'Sheikh Zuweid', 'Rafah', 'Bir el-Abed'],
        'New Valley': ['Kharga', 'Dakhla', 'Farafra', 'Baris'],
        'Luxor': ['Luxor City', 'Karnaq', 'Esna', 'Armant']
    };

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        governorate: 'Cairo',
        city: governoratesData['Cairo'][0],
        address: '',
        paymentMethod: 'cod'
    });

    // ================= GET CART FROM BACKEND =================
    useEffect(() => {
        if (!getToken()) {
            navigate('/auth');
            return;
        }

        /**
         * IMPORTANT:
         * Buy Now already fetched the cart.
         * ProductDetails passes that cart through React Router state.
         *
         * This prevents another GET /cart request.
         */
        const passedCart = location.state?.cart as Cart | undefined;

        if (passedCart) {
            setCart(passedCart);
            setLoading(false);
            return;
        }

        /**
         * Direct visit to Checkout:
         * No cart was passed, so load it normally.
         */
        const loadCart = async () => {
            try {
                const response = await apiFetch('/cart');
                const data = await response.json();

                if (!response.ok) {
                    if (response.status === 401) {
                        localStorage.removeItem('token');
                        navigate('/auth');
                        return;
                    }

                    alert(
                        data.message ||
                        'Unable to load your cart.'
                    );

                    return;
                }

                setCart(data.cart);
            } catch (error) {
                console.error(
                    'Checkout cart error:',
                    error
                );

                alert(
                    'Something went wrong while loading your cart.'
                );
            } finally {
                setLoading(false);
            }
        };

        loadCart();
    }, [navigate, location.state]);

    const handleGovernorateChange = (
        e: React.ChangeEvent<HTMLSelectElement>
    ) => {
        const selectedGov = e.target.value;
        const availableCities =
            governoratesData[selectedGov] || [];

        setFormData({
            ...formData,
            governorate: selectedGov,
            city: availableCities[0] || ''
        });
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // ================= PLACE ORDER =================
    const handleFinalOrder = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();

        if (!cart || cart.items.length === 0) {
            alert('Your cart is empty.');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await apiFetch('/orders', {
                method: 'POST',
                body: JSON.stringify({
                    shippingName:
                        `${formData.firstName} ${formData.lastName}`,
                    shippingEmail: formData.email,
                    shippingPhone: formData.phone,
                    shippingAddress: formData.address,
                    shippingCity: formData.city,
                    shippingCountry: 'Egypt'
                })
            });

            const data = await response.json();

            if (!response.ok) {
                if (response.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/auth');
                    return;
                }

                alert(
                    data.message ||
                    'Unable to place your order.'
                );

                return;
            }

            const createdOrderId = data.order.id;

            setOrderId(createdOrderId);

            // ================= STRIPE =================
            if (formData.paymentMethod === 'card') {
                const stripeResponse = await apiFetch(
                    '/stripe/create-checkout-session',
                    {
                        method: 'POST',
                        body: JSON.stringify({
                            orderId: createdOrderId
                        })
                    }
                );

                const stripeData =
                    await stripeResponse.json();

                if (!stripeResponse.ok) {
                    alert(
                        stripeData.message ||
                        'Unable to start Stripe payment.'
                    );

                    return;
                }

                if (stripeData.url) {
                    window.location.href =
                        stripeData.url;

                    return;
                }

                alert(
                    'Stripe payment URL was not returned.'
                );

                return;
            }

            // ================= COD =================
            setIsSubmitted(true);

            window.dispatchEvent(
                new Event('elara_cart_updated')
            );

        } catch (error) {
            console.error(
                'Final order error:',
                error
            );

            alert(
                'Something went wrong. Please try again.'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    // ================= LOADING =================
    if (loading) {
        return (
            <main className="min-h-screen bg-[#F7F4EF] text-[#171311] flex flex-col">
                <Navbar />

                <div className="flex-grow flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-8 h-8 border-2 border-[#1A1917] border-t-transparent rounded-full animate-spin mx-auto mb-4" />

                        <p className="text-xs uppercase tracking-[0.2em] text-[#59534E]">
                            Loading Checkout
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    // ================= EMPTY CART =================
    if (!cart || cart.items.length === 0) {
        return (
            <div className="min-h-screen bg-[#F7F4EF] flex flex-col">
                <Navbar />

                <div className="flex-grow flex flex-col items-center justify-center text-center px-4">
                    <h2 className="font-serif text-2xl mb-4 text-[#1A1917]">
                        No items to checkout
                    </h2>

                    <Link
                        to="/shop"
                        className="bg-[#1A1917] text-white px-6 py-3 rounded-full text-xs uppercase tracking-widest"
                    >
                        Back to Shop
                    </Link>
                </div>
            </div>
        );
    }

    // ================= TOTALS =================
    const subtotal = cart.items.reduce(
        (sum, item) =>
            sum +
            Number(item.product.price) *
            item.quantity,
        0
    );

    // نفس الـ backend بالضبط
    const shippingCost =
        subtotal >= 1000 ? 0 : 75;

    const total = subtotal + shippingCost;

    return (
        <main className="min-h-screen bg-[#F7F4EF] text-[#171311] flex flex-col justify-between">

            <Navbar />

            {/* ================= CHECKOUT CONTENT ================= */}
            <div className="max-w-[1200px] mx-auto w-full px-5 sm:px-8 py-10 flex-grow">

                <button
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#6B655F] hover:text-[#1A1917] mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Product
                </button>

                {isSubmitted ? (
                    <div className="bg-white p-10 sm:p-16 rounded-3xl border border-[#E3DDD3] text-center max-w-2xl mx-auto shadow-sm space-y-6">

                        <div className="w-16 h-16 bg-[#1A1917] text-white rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle2 className="w-8 h-8" />
                        </div>

                        <h1 className="font-serif text-3xl text-[#1A1917]">
                            Order Placed Successfully!
                        </h1>

                        <p className="text-sm text-[#59534E] leading-relaxed">
                            Thank you,{' '}
                            <span className="font-semibold text-[#1A1917]">
                                {formData.firstName}
                            </span>
                            . Your order has been placed and will be shipped to{' '}
                            <span className="font-semibold text-[#1A1917]">
                                {formData.city}, {formData.governorate}
                            </span>
                            .
                        </p>

                        {orderId && (
                            <div className="bg-[#F7F4EF] p-4 rounded-xl text-xs text-[#59534E] inline-block">
                                Order ID:{' '}
                                <span className="font-medium text-[#1A1917]">
                                    ELARA-{orderId}
                                </span>
                            </div>
                        )}

                        <div className="bg-[#F7F4EF] p-4 rounded-xl text-xs text-[#59534E] inline-block">
                            Payment Method:{' '}
                            <span className="font-medium text-[#1A1917]">
                                Cash on Delivery
                            </span>
                        </div>

                        <div className="pt-4 flex justify-center gap-4 flex-wrap">

                            <Link
                                to="/my-orders"
                                className="inline-block bg-[#8C7A5B] text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-widest hover:bg-[#1A1917] transition-colors"
                            >
                                View My Orders
                            </Link>

                            <Link
                                to="/shop"
                                className="inline-block bg-[#1A1917] text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-widest hover:bg-[#8C7A5B] transition-colors"
                            >
                                Continue Shopping
                            </Link>

                        </div>
                    </div>
                ) : (
                    <form
                        onSubmit={handleFinalOrder}
                        className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start"
                    >

                        {/* ================= SHIPPING ================= */}
                        <div className="bg-white p-6 sm:p-10 rounded-2xl border border-[#E3DDD3] shadow-sm space-y-6">

                            <h2 className="font-serif text-2xl text-[#1A1917] border-b border-[#E3DDD3] pb-4">
                                Shipping Information
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div>
                                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#59534E] mb-1">
                                        First Name
                                    </label>

                                    <input
                                        type="text"
                                        name="firstName"
                                        required
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        placeholder="Mariam"
                                        className="w-full px-4 py-3 rounded-lg border border-[#E3DDD3] bg-[#F7F4EF] text-xs focus:outline-none focus:border-[#1A1917]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#59534E] mb-1">
                                        Last Name
                                    </label>

                                    <input
                                        type="text"
                                        name="lastName"
                                        required
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        placeholder="Eldosoqi"
                                        className="w-full px-4 py-3 rounded-lg border border-[#E3DDD3] bg-[#F7F4EF] text-xs focus:outline-none focus:border-[#1A1917]"
                                    />
                                </div>

                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div>
                                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#59534E] mb-1">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="name@example.com"
                                        className="w-full px-4 py-3 rounded-lg border border-[#E3DDD3] bg-[#F7F4EF] text-xs focus:outline-none focus:border-[#1A1917]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#59534E] mb-1">
                                        Phone Number
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="01012345678"
                                        className="w-full px-4 py-3 rounded-lg border border-[#E3DDD3] bg-[#F7F4EF] text-xs focus:outline-none focus:border-[#1A1917]"
                                    />
                                </div>

                            </div>

                            {/* ================= GOVERNORATE ================= */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div>
                                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#59534E] mb-1">
                                        Governorate
                                    </label>

                                    <select
                                        name="governorate"
                                        value={formData.governorate}
                                        onChange={handleGovernorateChange}
                                        className="w-full px-4 py-3 rounded-lg border border-[#E3DDD3] bg-[#F7F4EF] text-xs focus:outline-none focus:border-[#1A1917]"
                                    >
                                        {Object.keys(governoratesData).map(
                                            (gov) => (
                                                <option
                                                    key={gov}
                                                    value={gov}
                                                >
                                                    {gov}
                                                </option>
                                            )
                                        )}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#59534E] mb-1">
                                        City / Area
                                    </label>

                                    <select
                                        name="city"
                                        required
                                        value={formData.city}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-[#E3DDD3] bg-[#F7F4EF] text-xs focus:outline-none focus:border-[#1A1917]"
                                    >
                                        {governoratesData[
                                            formData.governorate
                                        ]?.map((city) => (
                                            <option
                                                key={city}
                                                value={city}
                                            >
                                                {city}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                            </div>

                            {/* ================= ADDRESS ================= */}
                            <div>

                                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#59534E] mb-1">
                                    Detailed Street Address
                                </label>

                                <input
                                    type="text"
                                    name="address"
                                    required
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Street name, building number, floor, apartment"
                                    className="w-full px-4 py-3 rounded-lg border border-[#E3DDD3] bg-[#F7F4EF] text-xs focus:outline-none focus:border-[#1A1917]"
                                />

                            </div>

                            {/* ================= PAYMENT ================= */}
                            <div className="pt-4 border-t border-[#E3DDD3]">

                                <h3 className="font-serif text-lg text-[#1A1917] mb-3">
                                    Payment Method
                                </h3>

                                <div className="space-y-3">

                                    {/* COD */}
                                    <label
                                        className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${formData.paymentMethod === 'cod'
                                                ? 'border-[#1A1917] bg-[#F7F4EF]'
                                                : 'border-[#E3DDD3] bg-white'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">

                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value="cod"
                                                checked={
                                                    formData.paymentMethod ===
                                                    'cod'
                                                }
                                                onChange={() =>
                                                    setFormData({
                                                        ...formData,
                                                        paymentMethod: 'cod'
                                                    })
                                                }
                                                className="accent-[#1A1917]"
                                            />

                                            <span className="text-xs font-medium text-[#1A1917] flex items-center gap-2">
                                                <Banknote className="w-4 h-4 text-[#8C7A5B]" />
                                                Cash on Delivery (COD)
                                            </span>

                                        </div>

                                        <span className="text-[10px] text-[#59534E]">
                                            Pay when you receive
                                        </span>

                                    </label>

                                    {/* CARD */}
                                    <label
                                        className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${formData.paymentMethod === 'card'
                                                ? 'border-[#1A1917] bg-[#F7F4EF]'
                                                : 'border-[#E3DDD3] bg-white'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">

                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value="card"
                                                checked={
                                                    formData.paymentMethod ===
                                                    'card'
                                                }
                                                onChange={() =>
                                                    setFormData({
                                                        ...formData,
                                                        paymentMethod: 'card'
                                                    })
                                                }
                                                className="accent-[#1A1917]"
                                            />

                                            <span className="text-xs font-medium text-[#1A1917] flex items-center gap-2">
                                                <CreditCard className="w-4 h-4 text-[#8C7A5B]" />
                                                Credit Card / Debit Card (Stripe)
                                            </span>

                                        </div>

                                        <span className="text-[10px] text-[#59534E]">
                                            Visa, Mastercard
                                        </span>

                                    </label>

                                </div>
                            </div>

                        </div>

                        {/* ================= ORDER SUMMARY ================= */}
                        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E3DDD3] shadow-sm space-y-6">

                            <h2 className="font-serif text-2xl text-[#1A1917] border-b border-[#E3DDD3] pb-4">
                                Order Summary
                            </h2>

                            <div className="space-y-4">

                                {cart.items.map((item) => {

                                    const itemPrice =
                                        Number(item.product.price);

                                    const itemTotal =
                                        itemPrice * item.quantity;

                                    return (
                                        <div
                                            key={item.id}
                                            className="flex items-center gap-4 pb-4 border-b border-[#E3DDD3]"
                                        >

                                            <img
                                                src={item.product.image}
                                                alt={item.product.name}
                                                className="w-16 h-16 object-cover rounded-lg border border-[#E3DDD3]"
                                            />

                                            <div className="flex-grow">

                                                <h4 className="font-serif text-sm text-[#1A1917]">
                                                    {item.product.name}
                                                </h4>

                                                <p className="text-[11px] text-[#59534E]">
                                                    Qty: {item.quantity}
                                                </p>

                                            </div>

                                            <span className="text-sm font-medium text-[#1A1917]">
                                                {itemTotal.toLocaleString(
                                                    'en-EG'
                                                )}{' '}
                                                EGP
                                            </span>

                                        </div>
                                    );
                                })}

                            </div>

                            <div className="space-y-2 text-xs text-[#59534E]">

                                <div className="flex justify-between">
                                    <span>Subtotal</span>

                                    <span className="font-medium text-[#1A1917]">
                                        {subtotal.toLocaleString(
                                            'en-EG'
                                        )}{' '}
                                        EGP
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Shipping Fee</span>

                                    <span className="font-medium text-[#1A1917]">
                                        {shippingCost === 0
                                            ? 'FREE'
                                            : `${shippingCost} EGP`}
                                    </span>
                                </div>

                                <div className="flex justify-between pt-3 border-t border-[#E3DDD3] text-sm font-semibold text-[#1A1917]">

                                    <span>Total Amount</span>

                                    <span>
                                        {total.toLocaleString(
                                            'en-EG'
                                        )}{' '}
                                        EGP
                                    </span>

                                </div>

                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-[#1A1917] text-white py-4 rounded-xl text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#8C7A5B] transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                <ShieldCheck className="w-4 h-4" />

                                {isSubmitting
                                    ? 'Processing...'
                                    : formData.paymentMethod === 'card'
                                        ? 'Proceed to Stripe'
                                        : 'Place Order Now'}
                            </button>

                            <div className="flex items-center justify-center gap-2 text-[10px] text-[#59534E] pt-2">
                                <Truck className="w-3.5 h-3.5" />
                                Fast & secure delivery across Egypt
                            </div>

                        </div>

                    </form>
                )}

            </div>

            {/* ================= FOOTER ================= */}
            <footer className="w-full bg-[#292722] text-[#F1EEE8] overflow-hidden mt-12">

                <div className="max-w-[1280px] mx-auto px-[25px] md:px-[45px] lg:px-[70px] py-[35px] flex flex-col md:flex-row items-center justify-between gap-4">

                    <p className="m-0 text-[7px] tracking-[0.12em] uppercase font-sans text-[#88827A]">
                        © 2026 ELARA. ALL RIGHTS RESERVED.
                    </p>

                    <p className="m-0 text-[7px] tracking-[0.24em] uppercase font-sans text-[#88827A]">
                        MADE FOR THE MOMENTS THAT MATTER
                    </p>

                </div>

            </footer>

        </main>
    );
}
