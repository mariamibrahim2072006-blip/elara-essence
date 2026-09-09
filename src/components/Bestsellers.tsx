import { Plus } from 'lucide-react';

export default function Bestsellers() {
    const products = [
        { id: 1, name: 'Minimal Bubble', type: 'Soy Wax Candle', price: '$24.00' },
        { id: 2, name: 'Geometric Pillar', type: 'Sculptural Candle', price: '$28.00' },
        { id: 3, name: 'Ribbed Sphere', type: 'Aromatherapy Candle', price: '$26.00' },
        { id: 4, name: 'Classic Knot', type: 'Handmade Candle', price: '$30.00' },
    ];

    return (
        <section className="bg-[#1A1412] text-white py-16 px-6 border-t border-white/10">
            <div className="max-w-6xl mx-auto">
                {/* Header & Filter Tabs */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 border-b border-white/10 pb-4 gap-4">
                    <h3 className="font-serif text-2xl tracking-wide">Our Bestsellers</h3>
                    <div className="flex gap-6 text-xs tracking-widest text-[#C5A880]">
                        <span className="cursor-pointer border-b border-[#C5A880] pb-1">ALL SCENTS</span>
                        <span className="cursor-pointer text-white/60 hover:text-white transition">CANDLES</span>
                        <span className="cursor-pointer text-white/60 hover:text-white transition">DIFFUSERS</span>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <div key={product.id} className="bg-[#241C1A] p-4 rounded-lg flex flex-col justify-between group border border-white/5 shadow-md">
                            <div className="relative overflow-hidden mb-4 rounded h-60 bg-[#2A2421] flex items-center justify-center p-4 text-center border border-white/10">
                                <span className="font-serif text-[#C5A880] text-sm tracking-wider bg-[#1A1412]/80 px-4 py-2 rounded border border-white/10">
                                    {product.name}
                                </span>
                                <button className="absolute bottom-3 right-3 bg-white text-[#1A1412] p-2 rounded-full shadow hover:bg-[#C5A880] hover:text-white transition">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="mt-2">
                                <p className="text-[10px] text-[#C5A880] tracking-widest uppercase">{product.type}</p>
                                <h4 className="font-serif text-base mt-1 text-white">{product.name}</h4>
                                <p className="text-sm font-semibold mt-1 text-white/90">{product.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}