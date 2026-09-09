export default function MinimalSection() {
    return (
        <section className="bg-brand-dark text-white py-16 px-6 border-t border-white/10">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-6">
                    <p className="text-xs tracking-widest text-brand-accent uppercase">Minimal Design, Maximum Ambience</p>
                    <h3 className="font-serif text-3xl md:text-4xl leading-snug">
                        A Touch of Everyday Luxury & Calm
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed">
                        Hand-poured tapered candles and minimalist holders designed to create a serene, warm atmosphere in any corner of your home.
                    </p>
                    <button className="px-6 py-3 bg-transparent border border-white/30 text-white text-xs tracking-widest uppercase hover:bg-white hover:text-brand-dark transition duration-300">
                        EXPLORE COLLECTION
                    </button>
                </div>

                {/* Right Visual Box representing the editorial candles image in video */}
                <div className="grid grid-cols-3 gap-3 h-80">
                    <div className="bg-[#D4A373] rounded-lg flex items-end p-3 text-xs font-serif text-brand-dark font-semibold">Tapered Warmth</div>
                    <div className="bg-[#CCD5AE] rounded-lg flex items-end p-3 text-xs font-serif text-brand-dark font-semibold mt-6">Olive Grace</div>
                    <div className="bg-[#E9EDC9] rounded-lg flex items-end p-3 text-xs font-serif text-brand-dark font-semibold">Soft Ivory</div>
                </div>
            </div>
        </section>
    );
}