import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Search, UserRound, ShoppingCart, Menu } from 'lucide-react';
import Navbar from '../components/Navbar';

export const Contact: React.FC = () => {
    const [mobileMenu, setMobileMenu] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7] text-[#2C2C2C] flex flex-col justify-between">

            <Navbar />

            {/* ================= CONTACT CONTENT ================= */}
            <main className="py-16 px-4 sm:px-6 lg:px-8 flex-grow max-w-6xl mx-auto w-full">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h1 className="text-4xl font-serif tracking-wide mb-4 text-[#1A1A1A]">Get in Touch</h1>
                    <p className="text-gray-600 text-lg">
                        We would love to hear from you. Whether you have a question about our scents, orders, or anything else, our team is ready to answer.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* Info Side */}
                    <div className="bg-[#F4EBE1] p-8 sm:p-10 rounded-2xl space-y-8">
                        <h3 className="text-2xl font-serif text-[#1A1A1A]">Contact Information</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Fill out the form or reach out to us directly through our communication channels. We typically reply within 24 hours.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white rounded-full text-[#8C6D53] shadow-sm">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-[#1A1A1A]">Email Us</h4>
                                    <p className="text-gray-600 text-sm">support@elara.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white rounded-full text-[#8C6D53] shadow-sm">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-[#1A1A1A]">Call Us</h4>
                                    <p className="text-gray-600 text-sm">+20 123 456 7890</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white rounded-full text-[#8C6D53] shadow-sm">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-[#1A1A1A]">Location</h4>
                                    <p className="text-gray-600 text-sm">Cairo, Egypt</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-100">
                        {submitted ? (
                            <div className="text-center py-12 space-y-4">
                                <div className="w-16 h-16 bg-[#F4EBE1] text-[#8C6D53] rounded-full flex items-center justify-center mx-auto text-2xl font-serif">✓</div>
                                <h3 className="text-2xl font-serif text-[#1A1A1A]">Message Sent!</h3>
                                <p className="text-gray-600 text-sm">Thank you for reaching out. We will get back to you very soon.</p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="mt-4 px-6 py-2 bg-[#2C2C2C] text-white text-sm rounded-full hover:bg-[#8C6D53] transition-colors"
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <h3 className="text-2xl font-serif text-[#1A1A1A] mb-2">Send a Message</h3>

                                <div>
                                    <label className="block text-xs uppercase tracking-wider font-semibold text-gray-700 mb-2">Your Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Enter your name"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#8C6D53] text-sm bg-[#FDFBF7]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-wider font-semibold text-gray-700 mb-2">Your Email</label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="Enter your email"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#8C6D53] text-sm bg-[#FDFBF7]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-wider font-semibold text-gray-700 mb-2">Message</label>
                                    <textarea
                                        required
                                        rows={4}
                                        placeholder="How can we help you?"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#8C6D53] text-sm bg-[#FDFBF7]"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-[#2C2C2C] text-white py-3 rounded-full font-medium text-sm hover:bg-[#8C6D53] transition-colors flex items-center justify-center gap-2 shadow-sm"
                                >
                                    <Send className="w-4 h-4" /> Send Message
                                </button>
                            </form>
                        )}
                    </div>

                </div>
            </main>

            {/* ================= FOOTER ================= */}
            <footer className="w-full bg-[#292722] text-[#F1EEE8] overflow-hidden">
                <div className="max-w-[1280px] mx-auto px-[25px] md:px-[45px] lg:px-[70px] pt-[55px] md:pt-[65px] lg:pt-[75px]">
                    <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr_0.7fr] gap-[45px] md:gap-[30px] pb-[50px]">
                        <div className="max-w-[380px]">
                            <h2 className="m-0 font-serif font-light text-[30px] md:text-[34px] tracking-[0.20em] text-[#F1EEE8]">
                                ELARA
                            </h2>
                            <p className="m-0 mt-[17px] max-w-[330px] text-[10px] md:text-[11px] leading-[1.8] font-sans text-[#B9B3AA]">
                                Hand-poured candles made to bring warmth, atmosphere, and quiet beauty into everyday moments.
                            </p>
                        </div>

                        <div>
                            <p className="m-0 mb-[18px] text-[8px] tracking-[0.28em] uppercase font-sans font-semibold text-[#D7D0C7]">
                                EXPLORE
                            </p>
                            <div className="flex flex-col gap-[11px]">
                                <a href="/" className="text-[9px] tracking-[0.10em] font-sans text-[#AFA9A1] hover:text-white transition-colors duration-300">HOME</a>
                                <a href="/shop" className="text-[9px] tracking-[0.10em] font-sans text-[#AFA9A1] hover:text-white transition-colors duration-300">SHOP</a>
                                <a href="/our-fragrances" className="text-[9px] tracking-[0.10em] font-sans text-[#AFA9A1] hover:text-white transition-colors duration-300">OUR FRAGRANCES</a>
                                <a href="/about" className="text-[9px] tracking-[0.10em] font-sans text-[#AFA9A1] hover:text-white transition-colors duration-300">OUR STORY</a>
                            </div>
                        </div>

                        <div>
                            <p className="m-0 mb-[18px] text-[8px] tracking-[0.28em] uppercase font-sans font-semibold text-[#D7D0C7]">
                                INFORMATION
                            </p>
                            <div className="flex flex-col gap-[11px]">
                                <a href="/faq" className="text-[9px] tracking-[0.10em] font-sans text-[#AFA9A1] hover:text-white transition-colors duration-300">FAQ</a>
                                <a href="/contact" className="text-[9px] tracking-[0.10em] font-sans text-white font-bold transition-colors duration-300">CONTACT</a>
                            </div>
                        </div>
                    </div>

                    <div className="w-full h-[1px] bg-[#4A4742]" />

                    <div className="min-h-[65px] flex flex-col md:flex-row items-center justify-between gap-[15px] py-[20px]">
                        <p className="m-0 text-[7px] tracking-[0.12em] uppercase font-sans text-[#88827A]">
                            © 2026 ELARA. ALL RIGHTS RESERVED.
                        </p>
                        <p className="m-0 text-[7px] tracking-[0.24em] uppercase font-sans text-[#88827A]">
                            MADE FOR THE MOMENTS THAT MATTER
                        </p>
                        <a href="#home" className="text-[7px] tracking-[0.18em] uppercase font-sans text-[#B9B3AA] hover:text-white transition-colors duration-300">
                            BACK TO TOP ↑
                        </a>
                    </div>
                </div>
            </footer>

        </div>
    );
};