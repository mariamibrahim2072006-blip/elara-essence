
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ChevronDown,
    Search,
    PackageOpen,
    ShieldCheck,
    RefreshCcw,
    MessageSquareText,
} from 'lucide-react';
import Navbar from '../components/Navbar';

interface FaqItem {
    question: string;
    answer: string;
    category: string;
}

export const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [activeCategory, setActiveCategory] = useState<string>('All');
    const [searchQuery, setSearchQuery] = useState<string>('');

    const faqs: FaqItem[] = [
        {
            category: 'Orders & Shipping',
            question: 'What is the processing and delivery time?',
            answer:
                'Orders are typically crafted, hand-poured, and packaged within 1-2 business days. Standard local shipping takes an additional 2-4 business days depending on your governorate.',
        },
        {
            category: 'Orders & Shipping',
            question: 'Can I modify or cancel my order after placing it?',
            answer:
                'Since our team prepares orders swiftly, changes or cancellations can only be accommodated within 2 hours of placement. Please contact our support team immediately.',
        },
        {
            category: 'Orders & Shipping',
            question: 'Do you offer international or nationwide shipping?',
            answer:
                'We currently deliver across all major governorates in Egypt with secure, premium packaging to protect our natural wax candles.',
        },
        {
            category: 'Candle Care',
            question:
                'How do I get the cleanest burn and longest life from my candle?',
            answer:
                'For your first burn, let the wax pool melt completely to the edges, about 2 to 3 hours, to prevent tunneling. Always trim the wick down to 1/4 inch before each relighting.',
        },
        {
            category: 'Candle Care',
            question: 'What kind of wax and ingredients do you use?',
            answer:
                'We exclusively use a 100% natural, eco-friendly soy and coconut wax blend combined with premium, phthalate-free fragrance oils for a pure, clean ambiance.',
        },
        {
            category: 'Products',
            question: 'Are ELARA fragrance oils safe for pets and children?',
            answer:
                'Yes, our oils are premium grade, paraben-free, and cruelty-free. However, we advise keeping burning candles out of reach of pets and active play areas.',
        },
        {
            category: 'Returns',
            question: 'What is your return and exchange policy?',
            answer:
                'If your item arrives broken or defective, send us photos within 48 hours of receipt, and we will promptly ship a fresh replacement free of charge. Used candles cannot be returned.',
        },
    ];

    const categories = [
        'All',
        'Orders & Shipping',
        'Candle Care',
        'Products',
        'Returns',
    ];

    const filteredFaqs = faqs.filter((faq) => {
        const matchesCategory =
            activeCategory === 'All' || faq.category === activeCategory;

        const search = searchQuery.toLowerCase().trim();

        const matchesSearch =
            search === '' ||
            faq.question.toLowerCase().includes(search) ||
            faq.answer.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;
    });

    const toggleAccordion = (index: number) => {
        setOpenIndex((current) => (current === index ? null : index));
    };

    return (
        <div className="min-h-screen bg-[#E7E1D8] text-[#332E29] flex flex-col font-sans">
            <Navbar />

            <main className="grow bg-[#E7E1D8] px-4 sm:px-6 lg:px-8 pt-8 md:pt-10 pb-16">
                <div className="max-w-6xl mx-auto">

                    {/* HERO */}
                    <section className="text-center">
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#B8AA98] bg-[#DDD5CA] px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-[#756857]">
                            <MessageSquareText size={14} strokeWidth={1.5} />
                            ELARA Support
                        </div>

                        <h1 className="mt-5 font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#302A25]">
                            Frequently Asked
                            <span className="block italic text-[#8E7A5D]">
                                Questions
                            </span>
                        </h1>

                        <p className="max-w-2xl mx-auto mt-4 text-sm sm:text-base leading-7 text-[#6F665D]">
                            Everything you need to know about ELARA candles,
                            orders, shipping, care, and returns.
                        </p>
                    </section>

                    {/* SEARCH */}
                    <section className="max-w-2xl mx-auto mt-7">
                        <div className="relative">
                            <Search
                                size={18}
                                strokeWidth={1.5}
                                className="absolute left-5 top-1/2 -translate-y-1/2 text-[#8B8176]"
                            />

                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) =>
                                    setSearchQuery(e.target.value)
                                }
                                placeholder="Search your question..."
                                className="w-full h-14 rounded-full border border-[#C8BDAF] bg-[#F2EEE8] pl-12 pr-5 text-sm text-[#332E29] placeholder:text-[#9A9085] outline-none transition focus:border-[#9B8768] focus:ring-2 focus:ring-[#9B8768]/10"
                            />
                        </div>
                    </section>

                    {/* CATEGORIES */}
                    <section className="mt-5 overflow-x-auto pb-2">
                        <div className="flex justify-center gap-2 min-w-max">
                            {categories.map((category) => {
                                const active = activeCategory === category;

                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        onClick={() => {
                                            setActiveCategory(category);
                                            setOpenIndex(0);
                                        }}
                                        className={`rounded-full px-5 py-2.5 text-xs transition-all duration-200 border ${active
                                                ? 'bg-[#3B352F] border-[#3B352F] text-[#F4F0E9]'
                                                : 'bg-[#F0EBE3] border-[#C8BDAF] text-[#665D53] hover:bg-[#E2DAD0]'
                                            }`}
                                    >
                                        {category}
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    {/* QUICK INFO */}
                    <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-9 mb-10">
                        <div className="rounded-2xl border border-[#C9BFB2] bg-[#F0EBE3] p-5">
                            <PackageOpen
                                size={21}
                                strokeWidth={1.4}
                                className="text-[#927E60]"
                            />
                            <h3 className="mt-4 text-sm font-medium text-[#3A342E]">
                                Orders & Shipping
                            </h3>
                            <p className="mt-2 text-xs leading-6 text-[#756C62]">
                                Information about delivery, processing, and
                                order changes.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#C9BFB2] bg-[#F0EBE3] p-5">
                            <ShieldCheck
                                size={21}
                                strokeWidth={1.4}
                                className="text-[#927E60]"
                            />
                            <h3 className="mt-4 text-sm font-medium text-[#3A342E]">
                                Candle Care
                            </h3>
                            <p className="mt-2 text-xs leading-6 text-[#756C62]">
                                Simple tips to help your ELARA candle burn
                                beautifully.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#C9BFB2] bg-[#F0EBE3] p-5">
                            <RefreshCcw
                                size={21}
                                strokeWidth={1.4}
                                className="text-[#927E60]"
                            />
                            <h3 className="mt-4 text-sm font-medium text-[#3A342E]">
                                Returns
                            </h3>
                            <p className="mt-2 text-xs leading-6 text-[#756C62]">
                                Clear information about damaged items,
                                exchanges, and returns.
                            </p>
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="max-w-4xl mx-auto">
                        {filteredFaqs.length > 0 ? (
                            <div className="space-y-3">
                                {filteredFaqs.map((faq, index) => {
                                    const isOpen = openIndex === index;

                                    return (
                                        <div
                                            key={`${faq.category}-${faq.question}`}
                                            className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen
                                                    ? 'border-[#B4A38D] bg-[#F2EEE8] shadow-[0_12px_35px_rgba(70,55,40,0.06)]'
                                                    : 'border-[#CEC4B8] bg-[#EEE8DF]'
                                                }`}
                                        >
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    toggleAccordion(index)
                                                }
                                                className="w-full flex items-center justify-between gap-5 px-5 sm:px-7 py-5 text-left"
                                            >
                                                <div>
                                                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#9A8565]">
                                                        {faq.category}
                                                    </span>

                                                    <h3 className="mt-2 text-sm sm:text-base font-medium leading-6 text-[#38312B]">
                                                        {faq.question}
                                                    </h3>
                                                </div>

                                                <span
                                                    className={`shrink-0 w-9 h-9 rounded-full border border-[#C6B9AA] flex items-center justify-center transition-transform duration-300 ${isOpen
                                                            ? 'rotate-180 bg-[#DED4C8]'
                                                            : 'bg-[#F4F0EA]'
                                                        }`}
                                                >
                                                    <ChevronDown
                                                        size={17}
                                                        strokeWidth={1.5}
                                                    />
                                                </span>
                                            </button>

                                            {isOpen && (
                                                <div className="px-5 sm:px-7 pb-6">
                                                    <div className="h-px bg-[#D7CEC3] mb-5" />

                                                    <p className="max-w-3xl text-sm leading-7 text-[#71675D]">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-[#C9BFB2] bg-[#F0EBE3] py-16 px-6 text-center">
                                <Search
                                    size={28}
                                    strokeWidth={1.2}
                                    className="mx-auto text-[#9A8A77]"
                                />

                                <h3 className="mt-5 font-serif text-2xl text-[#3A342E]">
                                    No questions found
                                </h3>

                                <p className="mt-2 text-sm text-[#776D63]">
                                    Try a different search term or category.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchQuery('');
                                        setActiveCategory('All');
                                        setOpenIndex(0);
                                    }}
                                    className="mt-6 rounded-full bg-[#3B352F] px-6 py-3 text-xs uppercase tracking-[0.12em] text-white transition hover:bg-[#514940]"
                                >
                                    Clear filters
                                </button>
                            </div>
                        )}
                    </section>

                    {/* CONTACT CTA */}
                    <section className="mt-12">
                        <div className="rounded-3xl bg-[#39332D] px-6 sm:px-10 py-10 sm:py-12 text-center text-[#F2EEE8]">
                            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6B394]">
                                Still need help?
                            </span>

                            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
                                We&apos;re here for you.
                            </h2>

                            <p className="max-w-lg mx-auto mt-3 text-sm leading-6 text-[#CFC7BD]">
                                If you couldn&apos;t find what you&apos;re
                                looking for, our team will be happy to help.
                            </p>

                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center mt-7 rounded-full bg-[#E8E0D5] px-7 py-3.5 text-xs uppercase tracking-[0.12em] text-[#3A342E] transition hover:bg-white"
                            >
                                Contact ELARA
                            </Link>
                        </div>
                    </section>
                </div>
            </main>

            {/* FOOTER */}
            <footer className="w-full bg-[#110E0D] text-[#F1EEE8] border-t border-white/10">
                <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

                        <div className="md:col-span-2">
                            <h2 className="font-serif text-2xl tracking-[0.08em]">
                                ELARA
                            </h2>

                            <p className="mt-4 max-w-md text-sm leading-7 text-white/55">
                                Handcrafted candles, considered fragrances,
                                and quiet objects designed to bring warmth,
                                atmosphere, and character into everyday spaces.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-[10px] uppercase tracking-[0.18em] text-white/45">
                                Explore
                            </h3>

                            <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
                                <Link
                                    to="/"
                                    className="hover:text-white transition"
                                >
                                    Home
                                </Link>

                                <Link
                                    to="/shop"
                                    className="hover:text-white transition"
                                >
                                    Shop
                                </Link>

                                <Link
                                    to="/our-fragrances"
                                    className="hover:text-white transition"
                                >
                                    Our Fragrances
                                </Link>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-[10px] uppercase tracking-[0.18em] text-white/45">
                                Help
                            </h3>

                            <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
                                <Link
                                    to="/faq"
                                    className="hover:text-white transition"
                                >
                                    FAQ
                                </Link>

                                <Link
                                    to="/contact"
                                    className="hover:text-white transition"
                                >
                                    Contact
                                </Link>

                                <Link
                                    to="/shop"
                                    className="hover:text-white transition"
                                >
                                    Shipping & Returns
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/35">
                        <p>
                            © {new Date().getFullYear()} ELARA Essence. All
                            rights reserved.
                        </p>

                        <p>Crafted with intention.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};


