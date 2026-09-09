import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    UserRound,
    ShoppingCart,
    Menu,
    ArrowUpRight,
    Heart,
} from "lucide-react";
import Navbar from "../components/Navbar";

export default function About() {
    const [mobileMenu, setMobileMenu] = useState(false);

    return (
        <div className="min-h-screen bg-[#FDFBF7] text-[#1A1816] font-sans selection:bg-[#B89A72] selection:text-white">
            <Navbar />
            {/* ================= HERO (صورتك الأصلية) ================= */}
            {/* ================= HERO ================= */}
            <section className="w-full bg-[#F5F0E6]">
                <div className="relative w-full h-[58vh] min-h-[430px] max-h-[680px] overflow-hidden">
                    <img
                        src="/candles/image.png"
                        alt="ELARA candle ritual"
                        className="w-full h-full object-cover object-center"
                    />

                    <div className="absolute inset-0 bg-black/10" />
                </div>
            </section>
            {/* ================= STORY INTRO ================= */}
            <section className="px-6 md:px-10 lg:px-[8vw] py-[100px] md:py-[130px] bg-[#FFFFFF]">
                <div className="max-w-[1100px] mx-auto text-center">

                    {/* Label */}
                    <span className="inline-block text-[10px] md:text-[11px] tracking-[0.3em] font-medium text-[#8C6D53] mb-7">
                        OUR STORY
                    </span>

                    {/* Main Heading */}
                    <h1 className="font-serif text-[38px] sm:text-[44px] md:text-[54px] lg:text-[64px] leading-[1.05] font-normal tracking-[-0.02em] text-[#1A1816] max-w-[900px] mx-auto">
                        A quieter way to bring fragrance home.
                    </h1>

                    {/* Divider */}
                    <div className="w-[42px] h-[1px] bg-[#C5A880] mx-auto my-9" />

                    {/* Story Text */}
                    <div className="max-w-[650px] mx-auto space-y-5">
                        <p className="text-[14px] md:text-[15px] leading-[1.9] text-[#4A423D]">
                            ELARA was created around a simple idea: fragrance should feel
                            personal, beautiful, and effortless.
                        </p>

                        <p className="text-[14px] md:text-[15px] leading-[1.9] text-[#4A423D]">
                            We create candles that become part of the spaces and rituals
                            you already love.
                        </p>
                    </div>

                </div>
            </section>

            {/* ================= IDEA ================= */}
            <section className="bg-[#f7e7e2] px-6 md:px-10 lg:px-[8vw] py-[85px] md:py-[105px]">
                <div className="max-w-[1250px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-28 items-center">
                        <div>
                            <span className="text-[10px] tracking-[0.25em] font-bold text-[#8C6D53]">
                                THE IDEA
                            </span>

                            <h2 className="mt-6 font-serif text-[37px] md:text-[45px] lg:text-[49px] leading-[1.1] font-normal text-[#1A1816] max-w-[550px]">
                                Scent is more than a fragrance.
                            </h2>
                        </div>

                        <div className="max-w-[500px]">
                            <p className="text-[14px] md:text-[15px] leading-[1.9] text-[#4A423D]">
                                It changes the feeling of a room. It marks a moment. It brings
                                back a memory.
                            </p>

                            <p className="mt-5 text-[14px] md:text-[15px] leading-[1.9] text-[#4A423D]">
                                That is why every ELARA fragrance is designed around an
                                atmosphere rather than a trend.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= CRAFT (صورتك الأصلية) ================= */}
            <section className="px-6 md:px-10 lg:px-[8vw] py-[100px] md:py-[125px] bg-[#FFFFFF]">
                <div className="max-w-[1250px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-24 items-center">
                        <div className="overflow-hidden rounded-2xl shadow-sm border border-gray-200">
                            <img
                                src="/candles/candle1.jpg"
                                alt="Handcrafted candle process"
                                className="w-full h-[430px] md:h-[520px] object-cover object-center"
                            />
                        </div>

                        <div className="lg:pr-8">
                            <span className="text-[10px] tracking-[0.25em] font-bold text-[#8C6D53]">
                                THE CRAFT
                            </span>

                            <h2 className="mt-6 font-serif text-[37px] md:text-[45px] lg:text-[49px] leading-[1.1] font-normal text-[#1A1816]">
                                Made slowly.
                                <br />
                                Made with intention.
                            </h2>

                            <p className="mt-7 text-[14px] md:text-[15px] leading-[1.9] text-[#4A423D] max-w-[470px]">
                                From the wax to the final fragrance, every candle is considered
                                as both a sensory object and a part of your home.
                            </p>

                            <p className="mt-4 text-[14px] md:text-[15px] leading-[1.9] text-[#4A423D] max-w-[470px]">
                                The result is something warm, understated, and made to stay.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= ELARA WAY ================= */}
            <section className="bg-[#f7e7e2] text-[#1A1816] px-6 md:px-10 lg:px-[8vw] py-[95px] md:py-[120px]">
                <div className="max-w-[1180px] mx-auto">

                    {/* Header */}
                    <div className="max-w-[650px] mb-16 md:mb-20">
                        <span className="text-[10px] tracking-[0.3em] font-medium text-[#8C6D53]">
                            THE ELARA WAY
                        </span>

                        <h2 className="mt-6 font-serif text-[40px] md:text-[52px] lg:text-[58px] leading-[1.05] font-normal text-[#1A1816] tracking-[-0.02em]">
                            Simple choices.
                            <br />
                            Thoughtful details.
                        </h2>
                    </div>

                    {/* Principles */}
                    <div className="max-w-[900px] ml-auto">

                        {/* 01 */}
                        <div className="py-7 border-t border-[#8C6D53]/20 grid grid-cols-[45px_1fr] md:grid-cols-[65px_1fr] gap-5 md:gap-8">
                            <span className="text-[10px] tracking-[0.18em] text-[#8C6D53] font-medium pt-1">
                                01
                            </span>

                            <div>
                                <h3 className="font-serif text-[25px] md:text-[28px] font-normal text-[#1A1816]">
                                    Considered fragrance
                                </h3>

                                <p className="mt-3 text-[13px] md:text-[14px] leading-[1.8] text-[#4A423D] max-w-[570px]">
                                    Fragrance profiles created to feel balanced, warm, and memorable.
                                </p>
                            </div>
                        </div>

                        {/* 02 */}
                        <div className="py-7 border-t border-[#8C6D53]/20 grid grid-cols-[45px_1fr] md:grid-cols-[65px_1fr] gap-5 md:gap-8">
                            <span className="text-[10px] tracking-[0.18em] text-[#8C6D53] font-medium pt-1">
                                02
                            </span>

                            <div>
                                <h3 className="font-serif text-[25px] md:text-[28px] font-normal text-[#1A1816]">
                                    Quiet design
                                </h3>

                                <p className="mt-3 text-[13px] md:text-[14px] leading-[1.8] text-[#4A423D] max-w-[570px]">
                                    Objects designed to belong naturally in your space rather than compete with it.
                                </p>
                            </div>
                        </div>

                        {/* 03 */}
                        <div className="py-7 border-t border-b border-[#8C6D53]/20 grid grid-cols-[45px_1fr] md:grid-cols-[65px_1fr] gap-5 md:gap-8">
                            <span className="text-[10px] tracking-[0.18em] text-[#8C6D53] font-medium pt-1">
                                03
                            </span>

                            <div>
                                <h3 className="font-serif text-[25px] md:text-[28px] font-normal text-[#1A1816]">
                                    Everyday rituals
                                </h3>

                                <p className="mt-3 text-[13px] md:text-[14px] leading-[1.8] text-[#4A423D] max-w-[570px]">
                                    Because the smallest moments deserve a little atmosphere.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>


            {/* ================= FINAL STATEMENT ================= */}
            <section className="px-6 md:px-10 lg:px-[8vw] py-[100px] md:py-[125px] bg-[#FFFFFF]">
                <div className="max-w-[1050px] mx-auto text-center">
                    <span className="text-[10px] tracking-[0.25em] font-bold text-[#8C6D53]">
                        ELARA
                    </span>

                    <h2 className="mt-6 font-serif text-[40px] md:text-[50px] lg:text-[58px] leading-[1.08] font-normal text-[#1A1816]">
                        Light with intention.
                    </h2>

                    <p className="mt-6 mx-auto max-w-[510px] text-[14px] leading-[1.9] text-[#4A423D]">
                        Discover fragrances created for slow evenings, quiet mornings,
                        thoughtful spaces, and everything in between.
                    </p>

                    <Link
                        to="/our-fragrances"
                        className="inline-flex items-center gap-3 mt-8 text-[10px] tracking-[0.22em] font-bold text-[#1A1816] border-b-2 border-[#1A1816] pb-2 hover:opacity-60 transition-opacity"
                    >
                        EXPLORE OUR FRAGRANCES
                        <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                    </Link>
                </div>
            </section>

            {/* ================= FOOTER ================= */}
            <footer className="bg-[#292522] text-[#F9F6F0] px-6 md:px-10 lg:px-[6vw] pt-[75px] pb-[35px]">
                <div className="max-w-[1400px] mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_0.7fr_1fr] gap-12 lg:gap-16">
                        <div>
                            <h3 className="font-serif text-[27px] tracking-[0.16em] text-white">
                                ELARA
                            </h3>

                            <p className="mt-5 max-w-[310px] text-[12px] leading-[1.9] text-[#B8ADA4]">
                                Sculptural candles, considered fragrances, and quiet objects
                                designed to bring warmth into everyday spaces.
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] tracking-[0.2em] text-[#D4B595] mb-5 font-bold">
                                EXPLORE
                            </p>

                            <div className="flex flex-col gap-3 text-[11px] text-[#B8ADA4]">
                                <Link to="/" className="hover:text-white transition-colors">
                                    Home
                                </Link>

                                <Link to="/shop" className="hover:text-white transition-colors">
                                    Shop
                                </Link>

                                <Link
                                    to="/our-fragrances"
                                    className="hover:text-white transition-colors"
                                >
                                    Our Fragrances
                                </Link>

                                <Link
                                    to="/about"
                                    className="hover:text-white transition-colors"
                                >
                                    About
                                </Link>
                            </div>
                        </div>

                        <div>
                            <p className="text-[10px] tracking-[0.2em] text-[#D4B595] mb-5 font-bold">
                                INFORMATION
                            </p>

                            <div className="flex flex-col gap-3 text-[11px] text-[#B8ADA4]">
                                <Link to="/faq" className="hover:text-white transition-colors">
                                    FAQ
                                </Link>

                                <a href="#" className="hover:text-white transition-colors">
                                    Shipping
                                </a>

                                <a href="#" className="hover:text-white transition-colors">
                                    Contact
                                </a>

                                <a href="#" className="hover:text-white transition-colors">
                                    Privacy
                                </a>
                            </div>
                        </div>

                        <div>
                            <p className="text-[10px] tracking-[0.2em] text-[#D4B595] mb-5 font-bold">
                                STAY IN TOUCH
                            </p>

                            <p className="text-[12px] leading-[1.8] text-[#B8ADA4] mb-5">
                                Receive occasional notes from ELARA.
                            </p>

                            <div className="flex border-b border-[#6E635B] pb-3">
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    className="bg-transparent outline-none border-none flex-1 text-[11px] text-white placeholder:text-[#8C8077]"
                                />

                                <button className="text-[10px] tracking-[0.15em] text-[#D4B595] font-bold hover:text-white transition-colors">
                                    JOIN
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="mt-[65px] pt-5 border-t border-white/10 flex flex-col md:flex-row justify-between gap-3 text-[9px] tracking-[0.12em] text-[#8C8077]">
                        <p>© 2026 ELARA. ALL RIGHTS RESERVED.</p>

                        <p>CRAFTED FOR SLOWER LIVING.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}