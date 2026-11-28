import { Link } from "react-router-dom";
import { X, ArrowLeft, ShoppingBag } from "lucide-react";
import Navbar from "../components/Navbar";

export default function CheckoutCancel() {
    return (
        <main className="min-h-screen bg-[#F7F4EF] text-[#171311] flex flex-col justify-between">
            <Navbar />

            <div className="flex-grow w-full max-w-[720px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
                <div className="bg-white border border-[#E3DDD3] rounded-2xl shadow-sm px-6 sm:px-14 py-12 sm:py-16 text-center">
                    <div className="w-20 h-20 rounded-full bg-[#F7F4EF] border border-[#E3DDD3] flex items-center justify-center mx-auto mb-8">
                        <X className="w-8 h-8 text-[#8C7A5B]" strokeWidth={1.5} />
                    </div>

                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#8C7A5B] font-semibold mb-4">
                        Payment Cancelled
                    </p>

                    <h1 className="font-serif text-3xl sm:text-4xl text-[#171311] mb-5">
                        No Charge Was Made
                    </h1>

                    <p className="text-sm text-[#59534E] font-light leading-relaxed max-w-md mx-auto">
                        Your checkout was cancelled before the payment was
                        completed. Nothing was charged and the pieces you chose
                        are still in your cart whenever you are ready.
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                        <Link
                            to="/cart"
                            className="inline-flex items-center gap-2 bg-[#171311] text-white px-8 py-3.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-[#8C7A5B] transition-colors"
                        >
                            <ShoppingBag className="w-4 h-4" />
                            Back to Cart
                        </Link>

                        <Link
                            to="/shop"
                            className="inline-flex items-center gap-2 border border-[#171311] text-[#171311] px-8 py-3.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-[#171311] hover:text-white transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Continue Shopping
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
