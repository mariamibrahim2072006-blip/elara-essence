export default function MasterPerfumers() {
    const perfumers = [
        { id: 1, title: 'Sculptural Art' },
        { id: 2, title: 'Aromatherapy' },
        { id: 3, title: 'Minimalist Glow' },
        { id: 4, title: 'Pure Soy Wax' },
    ];

    return (
        <section className="bg-[#1A1412] text-white py-16 px-6 text-center border-t border-white/10">
            <h3 className="font-serif text-lg md:text-xl text-[#C5A880] mb-8 tracking-wide">
                Extraordinary candles made by master perfumers
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
                {perfumers.map((item) => (
                    <div key={item.id} className="relative group overflow-hidden rounded-lg bg-[#3A2E2B] h-72 flex items-center justify-center border border-white/10 shadow-lg">
                        <span className="text-[#C5A880] font-serif text-sm px-4 text-center z-10">
                            {item.title}
                        </span>
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                            <span className="text-white text-xs tracking-widest uppercase border-b border-white pb-1">View Collection</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}