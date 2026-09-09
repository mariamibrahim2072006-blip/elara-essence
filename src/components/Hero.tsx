import { Search, User, ShoppingBag } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative w-full min-h-screen bg-[#D5CBC1] overflow-hidden flex flex-col justify-between font-serif text-[#2C221E]">
      {/* Ø§Ù„Ø®Ù„ÙÙŠØ© (Ø§Ù„ØµÙˆØ±Ø© Ø§Ù„Ù†Ø¸ÙŠÙØ© Ù…Ù† Ù…Ø¬Ù„Ø¯ public) */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: `url('/hero-bg.jpg')`,
        }}
      ></div>

      {/* 1. Navbar (Ø´ÙØ§ÙØ© ÙÙˆÙ‚ Ø§Ù„ØµÙˆØ±Ø©) */}
      <header className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6 md:py-8 text-[#2C221E]">
        {/* Ø§Ø³Ù… Ø§Ù„Ø¨Ø±Ø§Ù†Ø¯ */}
        <div className="text-3xl md:text-4xl tracking-widest font-bold">
          ELARA
        </div>

        {/* Ø±ÙˆØ§Ø¨Ø· Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© */}
        <nav className="hidden md:flex items-center space-x-10 text-sm tracking-wider font-medium font-sans">
          <a href="#home" className="hover:opacity-75 transition">
            HOME
          </a>
          <a href="#shop" className="hover:opacity-75 transition">
            SHOP
          </a>
          <a href="#fragrances" className="hover:opacity-75 transition">
            OUR FRAGRANCES
          </a>
          <a href="#about" className="hover:opacity-75 transition">
            ABOUT
          </a>
          <a href="#faq" className="hover:opacity-75 transition">
            FAQ
          </a>
        </nav>

        {/* Ø§Ù„Ø£ÙŠÙ‚ÙˆÙ†Ø§Øª */}
        <div className="flex items-center space-x-6 text-[#2C221E]">
          <Search className="w-5 h-5 cursor-pointer hover:opacity-75 transition" />
          <User className="w-5 h-5 cursor-pointer hover:opacity-75 transition" />
          <div className="flex items-center space-x-1.5 cursor-pointer hover:opacity-75 transition group">
            <ShoppingBag className="w-5 h-5" />
            <span className="text-xs font-sans">0</span>
          </div>
        </div>
      </header>

      {/* 2. Hero Content (Ø§Ù„Ù†ØµÙˆØµ ÙˆØ§Ù„Ø¹Ù†ÙˆØ§Ù†) */}
      <div className="relative z-10 px-6 md:px-12 pb-12 flex flex-col md:flex-row md:items-end justify-between text-[#2C221E]">
        {/* Ø§Ù„Ø¹Ù†ÙˆØ§Ù† Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠ ÙˆØ§Ù„ÙˆØµÙ */}
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-6xl font-serif leading-tight">
            MORE THAN <br />A CANDLE
          </h1>
          <p className="mt-4 text-sm md:text-base font-sans leading-relaxed text-[#2C221E]/90 max-w-md">
            Spark memories or energy. Ignite emotions or relaxation. Illuminate
            inspiration or concentration. Like a bespoke perfume, our custom
            hand-poured candles tap into your unique recollections and
            aspirations to express a signature story.
          </p>
          <span className="block mt-4 text-xs font-sans text-[#2C221E]/70">
            Always burn candles 3 inches apart
          </span>

          <div className="mt-6">
            <a
              href="#create"
              className="inline-block bg-white text-[#2C221E] px-8 py-3 text-xs tracking-widest font-sans font-semibold shadow-sm hover:bg-[#2C221E] hover:text-white transition"
            >
              CREATE A CANDLE
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
