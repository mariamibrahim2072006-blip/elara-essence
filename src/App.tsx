import { useState } from "react";
import { Routes, Route, Link, Outlet } from "react-router-dom";
import Shop from "./pages/Shop";
import OurFragrancesPage from "./pages/OurFragrances";
import About from "./pages/About";
import { FAQ } from './pages/FAQ';
import { Contact } from './pages/Contact';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import Wishlist from './pages/Wishlist';
import Cart from "./pages/Cart";
import MyOrders from "./pages/MyOrders";
import CheckoutSuccess from "./pages/CheckoutSuccess";
import CheckoutCancel from "./pages/CheckoutCancel";
import { motion } from "framer-motion";
import { Auth } from './pages/Auth';

import {
  ShoppingCart,
  Search,
  UserRound,
  Menu,
  Heart,
} from "lucide-react";
import Navbar from "./components/Navbar";

function HomeContent() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <main className="min-h-screen bg-[#171311] text-[#F2EDE6] font-sans selection:bg-[#B89A72] selection:text-[#171311]">



      <Navbar />
      {/* =====================================================
    HERO SECTION
===================================================== */}
      <section
        id="home"
        className="
          relative
          w-full
          h-auto
          md:h-[calc(100vh-68px)]
          min-h-0
          overflow-hidden
          text-white
          bg-[#1c1c1c]
        "
      >
        <img
          src="/cleaned-hero.jpg"
          alt="ELARA candles"
          className="block md:hidden w-full h-auto"
        />
        <div
          className="
            hidden
            md:block
            absolute
            inset-0
            w-full
            h-full
            bg-cover
            bg-center
            bg-no-repeat
          "
          style={{
            backgroundImage: "url('/cleaned-hero.jpg')",
          }}
        />

        <div className="hidden md:block absolute inset-0 bg-black/20" />

        <div
          className="
            relative
            z-10
            w-full
            md:h-full
            flex
            items-center
            px-[25px]
            md:px-[35px]
            lg:px-[42px]
          "
        >
          <div
            className="
              static
              md:absolute
              md:left-[11.2%]
              md:top-[27%]
              w-full
              py-9
              md:py-0
              md:w-[410px]
              lg:w-[440px]
            "
          >
            <h1
              className="
                m-0
                font-serif
                font-light
                text-white
                text-[48px]
                md:text-[52px]
                lg:text-[56px]
                leading-[0.98]
                tracking-[-0.02em]
              "
            >
              More Than
              <br />
              <span className="italic font-light">A Candle</span>
            </h1>

            <p
              className="
                m-0
                mt-[27px]
                max-w-[430px]
                text-white/90
                text-[14px]
                md:text-[12px]
                [&>br]:hidden
                md:[&>br]:block
                leading-[1.55]
                font-sans
                font-normal
              "
            >
              Spark memories or energy. Ignite emotions or relaxation.
              {" "}<br className="hidden md:block" />
              Illuminate inspiration or concentration. Like a bespoke
              {" "}<br className="hidden md:block" />
              perfume, our custom hand-poured candles tap into your
              {" "}<br className="hidden md:block" />
              unique recollections and aspirations to express a
              {" "}<br className="hidden md:block" />
              signature story.
            </p>

            <p
              className="
                m-0
                mt-[10px]
                text-white/75
                text-[10px]
                md:text-[8px]
                tracking-[0.08em]
                uppercase
                font-sans
              "
            >
              Always burn candles 3 inches apart
            </p>

            <div className="mt-[26px]">
              <a
                href="/shop"
                className="
    inline-flex
    items-center
    justify-center
    w-[145px]
    h-[40px]
    bg-white
    text-black
    text-[8px]
    tracking-[0.16em]
    uppercase
    font-sans
    font-medium
    transition
    duration-300
    hover:bg-gray-100
  "
              >
                SHOP CANDLES
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* =========================================================
    BEST SELLERS
========================================================= */}

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        id="shop"
        className="
    w-full
    bg-[#FDFCF9]
    text-[#171311]
    pt-[45px]
    pb-[75px]
  "
      >
        {/* HEADER */}
        <div className="text-center mb-[42px]">
          <p
            className="
        m-0
        text-[8px]
        tracking-[0.38em]
        uppercase
        font-sans
        font-semibold
        text-[#5C554E]
      "
          >
            CANDLES & DIFFUSERS
          </p>

          <h2
            className="
        m-0
        mt-[12px]
        text-[25px]
        md:text-[27px]
        lg:text-[29px]
        tracking-[0.18em]
        uppercase
        font-sans
        font-semibold
        text-[#111111]
      "
          >
            COLLECTION BEST SELLERS
          </h2>
        </div>

        {/* PRODUCTS */}
        <div
          className="
      max-w-[1120px]
      mx-auto
      px-[25px]
      md:px-[30px]
      lg:px-[35px]
    "
        >
          <div
            className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-x-[20px]
        gap-y-[50px]
      "
          >
            {/* =================================================
          PRODUCT 1
      ================================================= */}
            <article className="group">
              <div
                className="
            relative
            w-full
            aspect-square
            bg-[#F1EEE8]
            overflow-hidden
            flex
            items-center
            justify-center
          "
              >
                <img
                  src="/candles/candle-1.jpg"
                  alt="Amber Veil Candle"
                  className="
              w-full
              h-full
              object-contain
              transition-transform
              duration-500
              group-hover:scale-[1.03]
            "
                />
              </div>

              <div className="text-center pt-[17px]">
                <h3
                  className="
              m-0
              text-[10px]
              tracking-[0.24em]
              uppercase
              font-sans
              font-bold
              text-[#111111]
            "
                >
                  AMBER VEIL
                </h3>

                <p
                  className="
              m-0
              mt-[7px]
              text-[9px]
              text-[#625C55]
              font-sans
              font-medium
            "
                >
                  Hand Poured Candle
                </p>

                <p
                  className="
              m-0
              mt-[9px]
              text-[10px]
              font-sans
              font-semibold
              text-[#171311]
            "
                >
                  750.00 EGP
                </p>

                <div
                  className="
              mt-[7px]
              text-[#817A72]
              text-[9px]
              tracking-[0.08em]
            "
                >
                  ★ ★ ★ ★ ★
                </div>
              </div>
            </article>

            {/* =================================================
          PRODUCT 2
      ================================================= */}
            <article className="group">
              <div
                className="
            relative
            w-full
            aspect-square
            bg-[#F1EEE8]
            overflow-hidden
            flex
            items-center
            justify-center
          "
              >
                <img
                  src="/candles/candle-2.jpg"
                  alt="Fresh Rain Candle"
                  className="
              w-full
              h-full
              object-contain
              transition-transform
              duration-500
              group-hover:scale-[1.03]
            "
                />
              </div>

              <div className="text-center pt-[17px]">
                <h3
                  className="
              m-0
              text-[10px]
              tracking-[0.24em]
              uppercase
              font-sans
              font-bold
              text-[#111111]
            "
                >
                  FRESH RAIN
                </h3>

                <p
                  className="
              m-0
              mt-[7px]
              text-[9px]
              text-[#625C55]
              font-sans
              font-medium
            "
                >
                  Hand Poured Candle
                </p>

                <p
                  className="
              m-0
              mt-[9px]
              text-[10px]
              font-sans
              font-semibold
              text-[#171311]
            "
                >
                  650.00 EGP
                </p>

                <div
                  className="
              mt-[7px]
              text-[#817A72]
              text-[9px]
              tracking-[0.08em]
            "
                >
                  ★ ★ ★ ★ ★
                </div>
              </div>
            </article>

            {/* =================================================
          PRODUCT 3
      ================================================= */}
            <article className="group">
              <div
                className="
            relative
            w-full
            aspect-square
            bg-[#F1EEE8]
            overflow-hidden
            flex
            items-center
            justify-center
          "
              >
                <img
                  src="/candles/candle-3.jpg"
                  alt="Santal Muse Candle"
                  className="
              w-full
              h-full
              object-contain
              transition-transform
              duration-500
              group-hover:scale-[1.03]
            "
                />
              </div>

              <div className="text-center pt-[17px]">
                <h3
                  className="
              m-0
              text-[10px]
              tracking-[0.24em]
              uppercase
              font-sans
              font-bold
              text-[#111111]
            "
                >
                  SANTAL MUSE
                </h3>

                <p
                  className="
              m-0
              mt-[7px]
              text-[9px]
              text-[#625C55]
              font-sans
              font-medium
            "
                >
                  Hand Poured Candle
                </p>

                <p
                  className="
              m-0
              mt-[9px]
              text-[10px]
              font-sans
              font-semibold
              text-[#171311]
            "
                >
                  950.00 EGP
                </p>

                <div
                  className="
              mt-[7px]
              text-[#817A72]
              text-[9px]
              tracking-[0.08em]
            "
                >
                  ★ ★ ★ ★ ★
                </div>
              </div>
            </article>

            {/* =================================================
          PRODUCT 4
      ================================================= */}
            <article className="group">
              <div
                className="
            relative
            w-full
            aspect-square
            bg-[#F1EEE8]
            overflow-hidden
            flex
            items-center
            justify-center
          "
              >
                {/* NEW */}
                <span
                  className="
              absolute
              z-10
              top-[12px]
              right-[12px]
              bg-white
              px-[11px]
              py-[5px]
              text-[7px]
              tracking-[0.20em]
              uppercase
              font-sans
              font-semibold
              text-[#171311]
            "
                >
                  NEW
                </span>

                <img
                  src="/candles/candle-4.jpg"
                  alt="Ivory Cloud Candle"
                  className="
              w-full
              h-full
              object-contain
              transition-transform
              duration-500
              group-hover:scale-[1.03]
            "
                />
              </div>

              <div className="text-center pt-[17px]">
                <h3
                  className="
              m-0
              text-[10px]
              tracking-[0.24em]
              uppercase
              font-sans
              font-bold
              text-[#111111]
            "
                >
                  IVORY CLOUD
                </h3>

                <p
                  className="
              m-0
              mt-[7px]
              text-[9px]
              text-[#625C55]
              font-sans
              font-medium
            "
                >
                  Hand Poured Candle
                </p>

                <p
                  className="
              m-0
              mt-[9px]
              text-[10px]
              font-sans
              font-semibold
              text-[#171311]
            "
                >
                  850.00 EGP
                </p>

                <div
                  className="
              mt-[7px]
              text-[#817A72]
              text-[9px]
              tracking-[0.08em]
            "
                >
                  ★ ★ ★ ★ ★
                </div>
              </div>
            </article>
          </div>

          {/* =================================================
        VIEW ALL CANDLES
    ================================================= */}

          <div className="flex justify-center mt-[48px]">
            <a
              href="#shop"
              className="
    inline-flex
    items-center
    justify-center
    min-w-[143px]
    h-[34px]
    px-[22px]
    border
    border-[#171311]
    bg-transparent
    text-[#171311]
    text-[9px]
    tracking-[0.18em]
    uppercase
    font-sans
    font-semibold
    transition-all
    duration-300
    hover:bg-[#171311]
    hover:text-white
  "
            >
              VIEW ALL CANDLES
            </a>
          </div>
        </div>
      </motion.section>
      {/* =====================================================
    BRAND STORY SECTION — AFTER BEST SELLERS
===================================================== */}

      {/* =====================================================
    SECTION 3 — ELARA ESSENCE
===================================================== */}
      <section
        id="essence"
        className="
    w-full
    bg-[#F4F0EA]
    text-[#29231F]
    py-[35px]
    md:py-[45px]
    lg:py-[50px]
    overflow-hidden
  "
      >
        <div
          className="
      max-w-[1500px]
      mx-auto
      px-[20px]
      md:px-[40px]
      lg:px-[65px]
    "
        >
          {/* =================================================
        MAIN LAYOUT
    ================================================= */}
          <div
            className="
        grid
        grid-cols-1
        lg:grid-cols-[0.82fr_1.18fr]
        gap-[25px]
        lg:gap-[45px]
        items-center
      "
          >
            {/* =================================================
          LEFT SIDE
      ================================================= */}
            <div
              className="
          min-w-0
          flex
          flex-col
          justify-between
        "
            >
              {/* =================================================
            INTRO
        ================================================= */}
              <div className="mb-[28px] md:mb-[32px] lg:mb-[35px]">
                <p
                  className="
              m-0
              text-[#A78660]
              text-[8px]
              md:text-[9px]
              tracking-[0.35em]
              uppercase
              font-sans
              font-medium
            "
                >
                  ELARA ESSENCE
                </p>

                <h2
                  className="
              m-0
              mt-[12px]
              font-serif
              font-light
              text-[38px]
              md:text-[46px]
              lg:text-[52px]
              leading-[0.96]
              tracking-[-0.025em]
              text-[#29231F]
            "
                >
                  A little light
                  <br />
                  <span className="italic">for every moment.</span>
                </h2>

                <p
                  className="
              m-0
              mt-[17px]
              max-w-[420px]
              text-[10px]
              md:text-[11px]
              lg:text-[12px]
              leading-[1.75]
              text-[#6F655D]
              font-sans
            "
                >
                  Sculptural candles designed to bring warmth, atmosphere, and
                  quiet beauty into every space. Each piece is carefully crafted
                  to become part of the moment, not simply part of the room.
                </p>
              </div>

              {/* =================================================
            FOUR CANDLES — 2 × 2
            FULL IMAGE — NO CROPPING
        ================================================= */}
              <div
                className="
            grid
            grid-cols-2
            gap-[8px]
            md:gap-[10px]
            lg:gap-[12px]
            w-full
            max-w-[440px]
          "
              >
                {/* CANDLE 7 */}
                <div
                  className="
              relative
              w-full
              h-[125px]
              md:h-[135px]
              lg:h-[145px]
              overflow-hidden
              bg-white
              flex
              items-center
              justify-center
              group
            "
                >
                  <img
                    src="/candles/candle-7.jpg"
                    alt="Elara Candle"
                    className="
                w-full
                h-full
                object-contain
                transition-transform
                duration-700
                group-hover:scale-[1.03]
              "
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>

                {/* CANDLE 9 */}
                <div
                  className="
              relative
              w-full
              h-[125px]
              md:h-[135px]
              lg:h-[145px]
              overflow-hidden
              bg-white
              flex
              items-center
              justify-center
              group
            "
                >
                  <img
                    src="/candles/candle-9.jpg"
                    alt="Elara Candle"
                    className="
                w-full
                h-full
                object-contain
                transition-transform
                duration-700
                group-hover:scale-[1.03]
              "
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>

                {/* CANDLE 11 */}
                <div
                  className="
              relative
              w-full
              h-[125px]
              md:h-[135px]
              lg:h-[145px]
              overflow-hidden
              bg-white
              flex
              items-center
              justify-center
              group
            "
                >
                  <img
                    src="/candles/candle-11.jpg"
                    alt="Elara Candle"
                    className="
                w-full
                h-full
                object-contain
                transition-transform
                duration-700
                group-hover:scale-[1.03]
              "
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>

                {/* CANDLE 41 */}
                <div
                  className="
              relative
              w-full
              h-[125px]
              md:h-[135px]
              lg:h-[145px]
              overflow-hidden
              bg-white
              flex
              items-center
              justify-center
              group
            "
                >
                  <img
                    src="/candles/candle-41.jpg"
                    alt="Elara Candle"
                    className="
                w-full
                h-full
                object-contain
                transition-transform
                duration-700
                group-hover:scale-[1.03]
              "
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              </div>
            </div>

            {/* =================================================
          RIGHT SIDE — VIDEO
      ================================================= */}
            <div
              className="
          relative
          w-full
          h-[390px]
          md:h-[460px]
          lg:h-[560px]
          overflow-hidden
          bg-[#F4F0EA]
        "
            >
              {/* =================================================
            VIDEO
            BLACK SIDE BARS CROPPED OUT
        ================================================= */}
              <video
                src="/videos/elara-essence.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="
            absolute
            top-1/2
            left-1/2
            w-full
            h-full
            object-cover
            -translate-x-1/2
            -translate-y-1/2
            scale-[1.55]
            md:scale-[1.5]
            lg:scale-[1.48]
          "
              />

              {/* =================================================
            SOFT BLEND
        ================================================= */}
              <div
                className="
            absolute
            inset-0
            bg-[#F4F0EA]/[0.035]
            pointer-events-none
          "
              />

              {/* =================================================
            VIDEO LABEL
        ================================================= */}
              <div
                className="
            absolute
            left-[18px]
            bottom-[18px]
            md:left-[23px]
            md:bottom-[23px]
            z-10
            pointer-events-none
          "
              >
                <p
                  className="
              m-0
              text-[7px]
              md:text-[8px]
              tracking-[0.3em]
              uppercase
              text-white
              font-sans
              drop-shadow-[0_1px_5px_rgba(0,0,0,0.4)]
            "
                >
                  ELARA ESSENCE
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* =====================================================
    SECTION 4 — THE SCENT EDIT
===================================================== */}
      {/* =====================================================
    SECTION 4 — THE SCENT EDIT
===================================================== */}
      <section
        id="ritual"
        className="
    w-full
    bg-[#EAE7E1]
    text-[#29231F]
    py-[50px]
    md:py-[65px]
    lg:py-[75px]
    overflow-hidden
  "
      >
        <div
          className="
      max-w-[1200px]
      mx-auto
      px-[25px]
      md:px-[40px]
      lg:px-[55px]
    "
        >
          {/* =================================================
        HEADER
    ================================================= */}

          <div className="text-center">
            <p
              className="
          m-0
          text-[#8D765F]
          text-[8px]
          md:text-[9px]
          tracking-[0.38em]
          uppercase
          font-sans
          font-semibold
        "
            >
              THE ELARA COLLECTION
            </p>

            <h2
              className="
          m-0
          mt-[12px]
          font-serif
          font-light
          text-[38px]
          md:text-[46px]
          lg:text-[52px]
          leading-[0.96]
          tracking-[-0.025em]
          text-[#29231F]
        "
            >
              The Scent
              <br />
              <span className="italic">Edit</span>
            </h2>

            <p
              className="
          m-0
          mt-[17px]
          mx-auto
          max-w-[400px]
          text-[#706860]
          text-[10px]
          md:text-[11px]
          leading-[1.7]
          font-sans
        "
            >
              Soft fragrances created to make everyday moments feel a little
              more special.
            </p>
          </div>

          {/* =================================================
        THREE SCENTS
    ================================================= */}

          <div
            className="
        mt-[52px]
        md:mt-[60px]
        grid
        grid-cols-1
        md:grid-cols-3
        gap-[30px]
        md:gap-[22px]
        lg:gap-[40px]
      "
          >
            {/* =================================================
          SCENT 1 — CANDLE 9
      ================================================= */}

            <article className="group text-center">
              <div
                className="
            relative
            mx-auto
            w-[185px]
            h-[185px]
            md:w-[200px]
            md:h-[200px]
            lg:w-[215px]
            lg:h-[215px]
            overflow-hidden
            bg-[#EAE5DD]
            flex
            items-center
            justify-center
          "
              >
                <img
                  src="/candles/candle-9.jpg"
                  alt="Amber Veil"
                  className="
              w-full
              h-full
              object-contain
              transition-transform
              duration-700
              ease-out
              group-hover:scale-[1.04]
            "
                />
              </div>

              <p
                className="
            m-0
            mt-[20px]
            text-[8px]
            tracking-[0.28em]
            uppercase
            text-[#9A8068]
            font-sans
            font-semibold
          "
              >
                01 — WARM
              </p>

              <h3
                className="
            m-0
            mt-[8px]
            font-serif
            font-light
            text-[24px]
            md:text-[26px]
            text-[#29231F]
          "
              >
                Amber Veil
              </h3>

              <p
                className="
            m-0
            mt-[7px]
            text-[9px]
            md:text-[10px]
            text-[#756C64]
            tracking-[0.06em]
            font-sans
          "
              >
                Amber · Vanilla · Cedar
              </p>
            </article>

            {/* =================================================
          SCENT 2 — CANDLE 81
      ================================================= */}

            <article className="group text-center">
              <div
                className="
            relative
            mx-auto
            w-[185px]
            h-[185px]
            md:w-[200px]
            md:h-[200px]
            lg:w-[215px]
            lg:h-[215px]
            overflow-hidden
            bg-[#EAE5DD]
            flex
            items-center
            justify-center
          "
              >
                <img
                  src="/candles/candle-81.jpg"
                  alt="Santal Muse"
                  className="
              w-full
              h-full
              object-contain
              transition-transform
              duration-700
              ease-out
              group-hover:scale-[1.04]
            "
                />
              </div>

              <p
                className="
            m-0
            mt-[20px]
            text-[8px]
            tracking-[0.28em]
            uppercase
            text-[#9A8068]
            font-sans
            font-semibold
          "
              >
                02 — WOODY
              </p>

              <h3
                className="
            m-0
            mt-[8px]
            font-serif
            font-light
            text-[24px]
            md:text-[26px]
            text-[#29231F]
          "
              >
                Santal Muse
              </h3>

              <p
                className="
            m-0
            mt-[7px]
            text-[9px]
            md:text-[10px]
            text-[#756C64]
            tracking-[0.06em]
            font-sans
          "
              >
                Sandalwood · Fig · Musk
              </p>
            </article>

            {/* =================================================
          SCENT 3 — CANDLE 82
          CHANGE ONLY THE IMAGE NAME IF NEEDED
      ================================================= */}

            <article className="group text-center">
              <div
                className="
            relative
            mx-auto
            w-[185px]
            h-[185px]
            md:w-[200px]
            md:h-[200px]
            lg:w-[215px]
            lg:h-[215px]
            overflow-hidden
            bg-[#EAE5DD]
            flex
            items-center
            justify-center
          "
              >
                <img
                  src="/candles/candle-3.jpg"
                  alt="Fresh Rain"
                  className="
              w-full
              h-full
              object-contain
              transition-transform
              duration-700
              ease-out
              group-hover:scale-[1.04]
            "
                />
              </div>

              <p
                className="
            m-0
            mt-[20px]
            text-[8px]
            tracking-[0.28em]
            uppercase
            text-[#9A8068]
            font-sans
            font-semibold
          "
              >
                03 — FRESH
              </p>

              <h3
                className="
            m-0
            mt-[8px]
            font-serif
            font-light
            text-[24px]
            md:text-[26px]
            text-[#29231F]
          "
              >
                Fresh Rain
              </h3>

              <p
                className="
            m-0
            mt-[7px]
            text-[9px]
            md:text-[10px]
            text-[#756C64]
            tracking-[0.06em]
            font-sans
          "
              >
                Rain · White Musk · Moss
              </p>
            </article>
          </div>

          {/* =================================================
        BUTTON
    ================================================= */}

          <div className="flex justify-center mt-[45px]">
            <a
              href="#shop"
              className="
          inline-flex
          items-center
          justify-center
          min-w-[140px]
          h-[35px]
          px-[20px]
          border
          border-[#29231F]
          bg-transparent
          text-[#29231F]
          text-[8px]
          tracking-[0.18em]
          uppercase
          font-sans
          font-semibold
          transition-all
          duration-300
          hover:bg-[#29231F]
          hover:text-[#F3F0EA]
        "
            >
              EXPLORE SCENTS
            </a>
          </div>
        </div>
      </section>
      {/* =====================================================
    BRAND BENEFITS BAR
    BETWEEN BEST SELLERS & ELARA ESSENCE
===================================================== */}

      <section
        className="
    w-full
    bg-[#D9D6D0]
    text-[#292722]
    border-y
    border-[#C8C4BC]
  "
      >
        <div
          className="
      max-w-[1400px]
      mx-auto
      px-[20px]
      md:px-[40px]
      lg:px-[70px]
    "
        >
          <div
            className="
        min-h-[92px]
        md:min-h-[105px]
        flex
        items-center
        justify-center
      "
          >
            <div
              className="
          w-full
          grid
          grid-cols-2
          md:grid-cols-4
          items-center
        "
            >
              {/* =================================================
            BENEFIT 1
        ================================================= */}
              <div
                className="
            flex
            flex-col
            items-center
            justify-center
            px-[10px]
            py-[12px]
            md:border-r
            border-[#BDB9B1]
          "
              >
                <p
                  className="
              m-0
              text-[8px]
              md:text-[9px]
              tracking-[0.20em]
              uppercase
              font-sans
              font-semibold
              text-[#292722]
              text-center
            "
                >
                  FREE DELIVERY
                </p>

                <p
                  className="
              m-0
              mt-[6px]
              text-[7px]
              md:text-[8px]
              tracking-[0.05em]
              font-sans
              text-[#68635C]
              text-center
            "
                >
                  On orders over 1,000 EGP
                </p>
              </div>

              {/* =================================================
            BENEFIT 2
        ================================================= */}
              <div
                className="
            flex
            flex-col
            items-center
            justify-center
            px-[10px]
            py-[12px]
            md:border-r
            border-[#BDB9B1]
          "
              >
                <p
                  className="
              m-0
              text-[8px]
              md:text-[9px]
              tracking-[0.20em]
              uppercase
              font-sans
              font-semibold
              text-[#292722]
              text-center
            "
                >
                  HAND POURED
                </p>

                <p
                  className="
              m-0
              mt-[6px]
              text-[7px]
              md:text-[8px]
              tracking-[0.05em]
              font-sans
              text-[#68635C]
              text-center
            "
                >
                  Made carefully by hand
                </p>
              </div>

              {/* =================================================
            BENEFIT 3
        ================================================= */}
              <div
                className="
            flex
            flex-col
            items-center
            justify-center
            px-[10px]
            py-[12px]
            md:border-r
            border-[#BDB9B1]
          "
              >
                <p
                  className="
              m-0
              text-[8px]
              md:text-[9px]
              tracking-[0.20em]
              uppercase
              font-sans
              font-semibold
              text-[#292722]
              text-center
            "
                >
                  PREMIUM WAX
                </p>

                <p
                  className="
              m-0
              mt-[6px]
              text-[7px]
              md:text-[8px]
              tracking-[0.05em]
              font-sans
              text-[#68635C]
              text-center
            "
                >
                  Carefully selected materials
                </p>
              </div>

              {/* =================================================
            BENEFIT 4
        ================================================= */}
              <div
                className="
            flex
            flex-col
            items-center
            justify-center
            px-[10px]
            py-[12px]
          "
              >
                <p
                  className="
              m-0
              text-[8px]
              md:text-[9px]
              tracking-[0.20em]
              uppercase
              font-sans
              font-semibold
              text-[#292722]
              text-center
            "
                >
                  LONG LASTING SCENT
                </p>

                <p
                  className="
              m-0
              mt-[6px]
              text-[7px]
              md:text-[8px]
              tracking-[0.05em]
              font-sans
              text-[#68635C]
              text-center
            "
                >
                  Fragrance that stays with you
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* =====================================================
    SECTION 5 — ELARA RITUAL
===================================================== */}
      <section
        id="ritual"
        className="
    w-full
    bg-[#EAE7E1]
    text-[#29231F]
    py-[70px]
    md:py-[90px]
    lg:py-[105px]
    overflow-hidden
  "
      >
        <div
          className="
      max-w-[1320px]
      mx-auto
      px-[25px]
      md:px-[45px]
      lg:px-[70px]
    "
        >
          <div
            className="
        grid
        grid-cols-1
        lg:grid-cols-[1.08fr_0.92fr]
        gap-[45px]
        lg:gap-[80px]
        items-center
      "
          >
            {/* =================================================
          LEFT — IMAGE
      ================================================= */}
            <div
              className="
    relative
    w-full
    h-[350px]
    md:h-[440px]
    lg:h-[500px]
    overflow-hidden
    bg-[#DED9D1]
  "
            >
              <img
                src="/candles/candle-20.jpg"
                alt="Elara candle ritual"
                className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
            transition-transform
            duration-[1200ms]
            hover:scale-[1.025]
          "
              />

              {/* subtle overlay */}
              <div
                className="
            absolute
            inset-0
            bg-black/[0.04]
            pointer-events-none
          "
              />

              {/* small image label */}
              <div
                className="
            absolute
            left-[20px]
            bottom-[20px]
            md:left-[28px]
            md:bottom-[28px]
          "
              >
                <p
                  className="
              m-0
              text-white
              text-[7px]
              md:text-[8px]
              tracking-[0.30em]
              uppercase
              font-sans
              drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]
            "
                >
                  THE ELARA RITUAL
                </p>
              </div>
            </div>

            {/* =================================================
          RIGHT — CONTENT
      ================================================= */}
            <div
              className="
          max-w-[470px]
          lg:pl-[10px]
        "
            >
              {/* eyebrow */}
              <p
                className="
            m-0
            text-[#92795E]
            text-[8px]
            md:text-[9px]
            tracking-[0.34em]
            uppercase
            font-sans
            font-semibold
          "
              >
                A MOMENT FOR YOU
              </p>

              {/* title */}
              <h2
                className="
            m-0
            mt-[16px]
            font-serif
            font-light
            text-[42px]
            md:text-[50px]
            lg:text-[58px]
            leading-[0.96]
            tracking-[-0.025em]
            text-[#29231F]
          "
              >
                Light the
                <br />
                <span className="italic">moment.</span>
              </h2>

              {/* description */}
              <p
                className="
            m-0
            mt-[23px]
            max-w-[400px]
            text-[10px]
            md:text-[11px]
            lg:text-[12px]
            leading-[1.8]
            text-[#665E57]
            font-sans
          "
              >
                Slow down, light a candle, and make room for the little moments
                that matter. Elara candles are made to turn everyday spaces into
                something warmer, calmer, and more personal.
              </p>

              {/* =================================================
            THREE STEPS
        ================================================= */}
              <div
                className="
            mt-[38px]
            border-t
            border-[#CFC9C1]
          "
              >
                {/* STEP 01 */}
                <div
                  className="
              flex
              items-center
              justify-between
              py-[16px]
              border-b
              border-[#CFC9C1]
            "
                >
                  <div className="flex items-center gap-[18px]">
                    <span
                      className="
                  text-[8px]
                  tracking-[0.20em]
                  text-[#92795E]
                  font-sans
                "
                    >
                      01
                    </span>

                    <span
                      className="
                  text-[9px]
                  md:text-[10px]
                  tracking-[0.22em]
                  uppercase
                  font-sans
                  font-semibold
                  text-[#29231F]
                "
                    >
                      LIGHT
                    </span>
                  </div>

                  <span
                    className="
                text-[8px]
                text-[#827970]
                font-sans
              "
                  >
                    Set the mood
                  </span>
                </div>

                {/* STEP 02 */}
                <div
                  className="
              flex
              items-center
              justify-between
              py-[16px]
              border-b
              border-[#CFC9C1]
            "
                >
                  <div className="flex items-center gap-[18px]">
                    <span
                      className="
                  text-[8px]
                  tracking-[0.20em]
                  text-[#92795E]
                  font-sans
                "
                    >
                      02
                    </span>

                    <span
                      className="
                  text-[9px]
                  md:text-[10px]
                  tracking-[0.22em]
                  uppercase
                  font-sans
                  font-semibold
                  text-[#29231F]
                "
                    >
                      BREATHE
                    </span>
                  </div>

                  <span
                    className="
                text-[8px]
                text-[#827970]
                font-sans
              "
                  >
                    Slow it down
                  </span>
                </div>

                {/* STEP 03 */}
                <div
                  className="
              flex
              items-center
              justify-between
              py-[16px]
              border-b
              border-[#CFC9C1]
            "
                >
                  <div className="flex items-center gap-[18px]">
                    <span
                      className="
                  text-[8px]
                  tracking-[0.20em]
                  text-[#92795E]
                  font-sans
                "
                    >
                      03
                    </span>

                    <span
                      className="
                  text-[9px]
                  md:text-[10px]
                  tracking-[0.22em]
                  uppercase
                  font-sans
                  font-semibold
                  text-[#29231F]
                "
                    >
                      ENJOY
                    </span>
                  </div>

                  <span
                    className="
                text-[8px]
                text-[#827970]
                font-sans
              "
                  >
                    Stay in the moment
                  </span>
                </div>
              </div>

              {/* BUTTON */}
              <div className="mt-[34px]">
                <a
                  href="#shop"
                  className="
              inline-flex
              items-center
              justify-center
              min-w-[145px]
              h-[38px]
              px-[22px]
              border
              border-[#29231F]
              bg-[#29231F]
              text-[#F8F5F0]
              text-[8px]
              tracking-[0.19em]
              uppercase
              font-sans
              font-semibold
              transition-all
              duration-300
              hover:bg-transparent
              hover:text-[#29231F]
            "
                >
                  DISCOVER THE RITUAL
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* =====================================================
    SECTION 6 — OUR STORY
===================================================== */}
      <section
        id="story"
        className="
    w-full
    bg-[#DCDAD5]
    text-[#29231F]
    py-[55px]
    md:py-[70px]
    lg:py-[80px]
    overflow-hidden
  "
      >
        <div
          className="
      max-w-[1280px]
      mx-auto
      px-[25px]
      md:px-[45px]
      lg:px-[70px]
    "
        >
          <div
            className="
        grid
        grid-cols-1
        lg:grid-cols-[0.85fr_1.15fr]
        gap-[40px]
        lg:gap-[75px]
        items-center
      "
          >
            {/* =================================================
          LEFT — STORY TEXT
      ================================================= */}
            <div
              className="
          order-2
          lg:order-1
          max-w-[460px]
        "
            >
              {/* SECTION NUMBER */}
              <div className="flex items-center gap-[12px] mb-[20px]">
                <span
                  className="
              text-[8px]
              tracking-[0.20em]
              font-sans
              text-[#81766B]
            "
                >
                  06
                </span>

                <span
                  className="
              w-[35px]
              h-[1px]
              bg-[#A69F97]
            "
                />

                <span
                  className="
              text-[8px]
              tracking-[0.30em]
              uppercase
              font-sans
              font-semibold
              text-[#81766B]
            "
                >
                  OUR STORY
                </span>
              </div>

              {/* TITLE */}
              <h2
                className="
            m-0
            font-serif
            font-light
            text-[42px]
            md:text-[50px]
            lg:text-[58px]
            leading-[0.96]
            tracking-[-0.025em]
            text-[#29231F]
          "
              >
                Made for the
                <br />
                <span className="italic">moments that matter.</span>
              </h2>

              {/* DESCRIPTION */}
              <p
                className="
            m-0
            mt-[24px]
            max-w-[410px]
            text-[10px]
            md:text-[11px]
            lg:text-[12px]
            leading-[1.8]
            font-sans
            text-[#655D56]
          "
              >
                ELARA began with a simple idea: a candle should feel like more
                than an object in a room. It should create an atmosphere, hold a
                memory, and make an ordinary moment feel a little more special.
              </p>

              <p
                className="
            m-0
            mt-[13px]
            max-w-[410px]
            text-[10px]
            md:text-[11px]
            lg:text-[12px]
            leading-[1.8]
            font-sans
            text-[#655D56]
          "
              >
                Every piece is thoughtfully made with attention to form,
                fragrance, and the quiet beauty of everyday life.
              </p>

              {/* BUTTON */}
              <div className="mt-[30px]">
                <a
                  href="#shop"
                  className="
              inline-flex
              items-center
              justify-center
              min-w-[125px]
              h-[36px]
              px-[20px]
              border
              border-[#29231F]
              bg-transparent
              text-[#29231F]
              text-[8px]
              tracking-[0.19em]
              uppercase
              font-sans
              font-semibold
              transition-all
              duration-300
              hover:bg-[#29231F]
              hover:text-[#F4F1EC]
            "
                >
                  DISCOVER ELARA
                </a>
              </div>
            </div>

            {/* =================================================
          RIGHT — IMAGE
      ================================================= */}
            <div
              className="
          order-1
          lg:order-2
          relative
          w-full
          h-[350px]
          md:h-[450px]
          lg:h-[510px]
          overflow-hidden
          bg-[#CFCBC5]
        "
            >
              <img
                src="/candles/candle-10.jpg"
                alt="Elara candle"
                className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
            transition-transform
            duration-[1200ms]
            hover:scale-[1.025]
          "
              />

              {/* IMAGE OVERLAY */}
              <div
                className="
            absolute
            inset-0
            bg-black/[0.035]
            pointer-events-none
          "
              />

              {/* IMAGE LABEL */}
              <div
                className="
            absolute
            left-[20px]
            bottom-[20px]
            md:left-[26px]
            md:bottom-[26px]
          "
              >
                <p
                  className="
              m-0
              text-white
              text-[7px]
              md:text-[8px]
              tracking-[0.30em]
              uppercase
              font-sans
              drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]
            "
                >
                  ELARA — MADE BY HAND
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* =====================================================
    SECTION 7 — CUSTOMER REVIEWS
===================================================== */}
      <section
        id="reviews"
        className="
    w-full
    bg-[#E7E5E0]
    text-[#29231F]
    py-[55px]
    md:py-[70px]
    lg:py-[80px]
    overflow-hidden
  "
      >
        <div
          className="
      max-w-[1200px]
      mx-auto
      px-[25px]
      md:px-[40px]
      lg:px-[55px]
    "
        >
          {/* =================================================
        HEADER
    ================================================= */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-[12px] mb-[18px]">
              <span
                className="
            w-[30px]
            h-[1px]
            bg-[#AAA49C]
          "
              />

              <p
                className="
            m-0
            text-[8px]
            md:text-[9px]
            tracking-[0.32em]
            uppercase
            font-sans
            font-semibold
            text-[#756C63]
          "
              >
                07 — WHAT THEY SAY
              </p>

              <span
                className="
            w-[30px]
            h-[1px]
            bg-[#AAA49C]
          "
              />
            </div>

            <h2
              className="
          m-0
          font-serif
          font-light
          text-[38px]
          md:text-[46px]
          lg:text-[52px]
          leading-[0.98]
          tracking-[-0.02em]
          text-[#29231F]
        "
            >
              Loved by
              <br />
              <span className="italic">candle lovers.</span>
            </h2>
          </div>

          {/* =================================================
        REVIEWS
    ================================================= */}
          <div
            className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-[14px]
        md:gap-[18px]
        mt-[45px]
        md:mt-[55px]
      "
          >
            {/* =================================================
          REVIEW 1
      ================================================= */}
            <article
              className="
          bg-[#F3F1ED]
          px-[25px]
          py-[30px]
          md:px-[28px]
          md:py-[34px]
          min-h-[225px]
          flex
          flex-col
          justify-between
          border
          border-[#D8D4CE]
          transition-transform
          duration-500
          hover:-translate-y-[3px]
        "
            >
              <div>
                {/* STARS */}
                <div
                  className="
              text-[#92795E]
              text-[10px]
              tracking-[0.10em]
              mb-[20px]
            "
                >
                  ★ ★ ★ ★ ★
                </div>

                {/* REVIEW */}
                <p
                  className="
              m-0
              text-[11px]
              md:text-[12px]
              leading-[1.75]
              font-serif
              text-[#4F4842]
            "
                >
                  “The scent is beautiful and subtle. It makes my whole room
                  feel warmer without being overwhelming.â€
                </p>
              </div>

              {/* CUSTOMER */}
              <div className="mt-[24px]">
                <p
                  className="
              m-0
              text-[8px]
              tracking-[0.20em]
              uppercase
              font-sans
              font-semibold
              text-[#29231F]
            "
                >
                  SOPHIA M.
                </p>

                <p
                  className="
              m-0
              mt-[5px]
              text-[7px]
              tracking-[0.12em]
              uppercase
              font-sans
              text-[#8A8178]
            "
                >
                  VERIFIED CUSTOMER
                </p>
              </div>
            </article>

            {/* =================================================
          REVIEW 2
      ================================================= */}
            <article
              className="
          bg-[#F3F1ED]
          px-[25px]
          py-[30px]
          md:px-[28px]
          md:py-[34px]
          min-h-[225px]
          flex
          flex-col
          justify-between
          border
          border-[#D8D4CE]
          transition-transform
          duration-500
          hover:-translate-y-[3px]
        "
            >
              <div>
                {/* STARS */}
                <div
                  className="
              text-[#92795E]
              text-[10px]
              tracking-[0.10em]
              mb-[20px]
            "
                >
                  ★ ★ ★ ★ ★
                </div>

                {/* REVIEW */}
                <p
                  className="
              m-0
              text-[11px]
              md:text-[12px]
              leading-[1.75]
              font-serif
              text-[#4F4842]
            "
                >
                  “I bought one as a gift and ended up ordering another for
                  myself. The design is simple, elegant, and feels so special.â€
                </p>
              </div>

              {/* CUSTOMER */}
              <div className="mt-[24px]">
                <p
                  className="
              m-0
              text-[8px]
              tracking-[0.20em]
              uppercase
              font-sans
              font-semibold
              text-[#29231F]
            "
                >
                  MAYA R.
                </p>

                <p
                  className="
              m-0
              mt-[5px]
              text-[7px]
              tracking-[0.12em]
              uppercase
              font-sans
              text-[#8A8178]
            "
                >
                  VERIFIED CUSTOMER
                </p>
              </div>
            </article>

            {/* =================================================
          REVIEW 3
      ================================================= */}
            <article
              className="
          bg-[#F3F1ED]
          px-[25px]
          py-[30px]
          md:px-[28px]
          md:py-[34px]
          min-h-[225px]
          flex
          flex-col
          justify-between
          border
          border-[#D8D4CE]
          transition-transform
          duration-500
          hover:-translate-y-[3px]
        "
            >
              <div>
                {/* STARS */}
                <div
                  className="
              text-[#92795E]
              text-[10px]
              tracking-[0.10em]
              mb-[20px]
            "
                >
                  ★ ★ ★ ★ ★
                </div>

                {/* REVIEW */}
                <p
                  className="
              m-0
              text-[11px]
              md:text-[12px]
              leading-[1.75]
              font-serif
              text-[#4F4842]
            "
                >
                  “Elara has completely changed the mood of my evening
                  routine. The candle looks gorgeous even when it is not lit.â€
                </p>
              </div>

              {/* CUSTOMER */}
              <div className="mt-[24px]">
                <p
                  className="
              m-0
              text-[8px]
              tracking-[0.20em]
              uppercase
              font-sans
              font-semibold
              text-[#29231F]
            "
                >
                  LINA A.
                </p>

                <p
                  className="
              m-0
              mt-[5px]
              text-[7px]
              tracking-[0.12em]
              uppercase
              font-sans
              text-[#8A8178]
            "
                >
                  VERIFIED CUSTOMER
                </p>
              </div>
            </article>
          </div>

          {/* =================================================
        BOTTOM STATEMENT
    ================================================= */}
          <div
            className="
        flex
        items-center
        justify-center
        gap-[15px]
        mt-[38px]
      "
          >
            <span
              className="
          w-[45px]
          h-[1px]
          bg-[#B5AFA7]
        "
            />

            <p
              className="
          m-0
          text-[7px]
          md:text-[8px]
          tracking-[0.28em]
          uppercase
          font-sans
          text-[#817970]
        "
            >
              MADE TO BE FELT
            </p>

            <span
              className="
          w-[45px]
          h-[1px]
          bg-[#B5AFA7]
        "
            />
          </div>
        </div>
      </section>
      {/* =====================================================
    SECTION 8 — STAY IN THE LIGHT
===================================================== */}
      <section
        id="newsletter"
        className="
    w-full
    bg-[#D7D5D0]
    text-[#29231F]
    py-[65px]
    md:py-[80px]
    lg:py-[95px]
    overflow-hidden
  "
      >
        <div
          className="
      max-w-[900px]
      mx-auto
      px-[25px]
      md:px-[40px]
      text-center
    "
        >
          {/* SMALL LABEL */}
          <p
            className="
        m-0
        text-[#81766B]
        text-[8px]
        md:text-[9px]
        tracking-[0.34em]
        uppercase
        font-sans
        font-semibold
      "
          >
            STAY CONNECTED
          </p>

          {/* TITLE */}
          <h2
            className="
        m-0
        mt-[15px]
        font-serif
        font-light
        text-[42px]
        md:text-[52px]
        lg:text-[60px]
        leading-[0.95]
        tracking-[-0.025em]
        text-[#29231F]
      "
          >
            Stay in the
            <br />
            <span className="italic">light.</span>
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
        m-0
        mt-[20px]
        mx-auto
        max-w-[430px]
        text-[10px]
        md:text-[11px]
        leading-[1.75]
        font-sans
        text-[#655D56]
      "
          >
            Join the ELARA world for new scents, special releases, and little
            moments worth slowing down for.
          </p>

          {/* =================================================
        EMAIL FORM
    ================================================= */}
          <form
            className="
        flex
        flex-col
        sm:flex-row
        items-stretch
        justify-center
        max-w-[520px]
        mx-auto
        mt-[30px]
      "
            onSubmit={(e) => e.preventDefault()}
          >
            {/* EMAIL */}
            <input
              type="email"
              placeholder="YOUR EMAIL ADDRESS"
              aria-label="Email address"
              className="
          w-full
          h-[42px]
          px-[17px]
          bg-[#F1EFEB]
          border
          border-[#BDB8B0]
          outline-none
          text-[#29231F]
          placeholder:text-[#8A837B]
          placeholder:tracking-[0.12em]
          placeholder:text-[8px]
          font-sans
          text-[9px]
          focus:border-[#29231F]
          transition-colors
        "
            />

            {/* BUTTON */}
            <button
              type="submit"
              className="
          mt-[8px]
          sm:mt-0
          sm:ml-[8px]
          h-[42px]
          px-[25px]
          bg-[#29231F]
          text-[#F4F1EC]
          text-[8px]
          tracking-[0.19em]
          uppercase
          font-sans
          font-semibold
          whitespace-nowrap
          transition-all
          duration-300
          hover:bg-[#49423C]
        "
            >
              JOIN ELARA
            </button>
          </form>

          {/* PRIVACY NOTE */}
          <p
            className="
        m-0
        mt-[14px]
        text-[7px]
        tracking-[0.08em]
        font-sans
        text-[#817970]
      "
          >
            NO SPAM. JUST BEAUTIFUL THINGS.
          </p>

          {/* DECORATIVE LINE */}
          <div
            className="
        flex
        items-center
        justify-center
        gap-[14px]
        mt-[38px]
      "
          >
            <span
              className="
          w-[40px]
          h-[1px]
          bg-[#B4AEA6]
        "
            />

            <span
              className="
          w-[4px]
          h-[4px]
          rounded-full
          bg-[#92795E]
        "
            />

            <span
              className="
          w-[40px]
          h-[1px]
          bg-[#B4AEA6]
        "
            />
          </div>
        </div>
      </section>

      {/* =====================================================
    FOOTER — ELARA
===================================================== */}
      <footer
        className="
    w-full
    bg-[#292722]
    text-[#F1EEE8]
    overflow-hidden
  "
      >
        <div
          className="
      max-w-[1280px]
      mx-auto
      px-[25px]
      md:px-[45px]
      lg:px-[70px]
      pt-[55px]
      md:pt-[65px]
      lg:pt-[75px]
    "
        >
          {/* =================================================
        TOP
    ================================================= */}
          <div
            className="
        grid
        grid-cols-1
        md:grid-cols-[1.3fr_0.7fr_0.7fr]
        gap-[45px]
        md:gap-[30px]
        pb-[50px]
      "
          >
            {/* BRAND */}
            <div className="max-w-[380px]">
              <h2
                className="
            m-0
            font-serif
            font-light
            text-[30px]
            md:text-[34px]
            tracking-[0.20em]
            text-[#F1EEE8]
          "
              >
                ELARA
              </h2>

              <p
                className="
            m-0
            mt-[17px]
            max-w-[330px]
            text-[10px]
            md:text-[11px]
            leading-[1.8]
            font-sans
            text-[#B9B3AA]
          "
              >
                Hand-poured candles made to bring warmth, atmosphere, and quiet
                beauty into everyday moments.
              </p>
            </div>

            {/* EXPLORE */}
            <div>
              <p
                className="
            m-0
            mb-[18px]
            text-[8px]
            tracking-[0.28em]
            uppercase
            font-sans
            font-semibold
            text-[#D7D0C7]
          "
              >
                EXPLORE
              </p>

              <div
                className="
            flex
            flex-col
            gap-[11px]
          "
              >
                <a
                  href="#home"
                  className="
              text-[9px]
              tracking-[0.10em]
              font-sans
              text-[#AFA9A1]
              hover:text-white
              transition-colors
              duration-300
            "
                >
                  HOME
                </a>

                <a
                  href="#shop"
                  className="
              text-[9px]
              tracking-[0.10em]
              font-sans
              text-[#AFA9A1]
              hover:text-white
              transition-colors
              duration-300
            "
                >
                  SHOP
                </a>

                <a
                  href="#essence"
                  className="
              text-[9px]
              tracking-[0.10em]
              font-sans
              text-[#AFA9A1]
              hover:text-white
              transition-colors
              duration-300
            "
                >
                  ELARA ESSENCE
                </a>

                <a
                  href="#story"
                  className="
              text-[9px]
              tracking-[0.10em]
              font-sans
              text-[#AFA9A1]
              hover:text-white
              transition-colors
              duration-300
            "
                >
                  OUR STORY
                </a>
              </div>
            </div>

            {/* HELP */}
            <div>
              <p
                className="
            m-0
            mb-[18px]
            text-[8px]
            tracking-[0.28em]
            uppercase
            font-sans
            font-semibold
            text-[#D7D0C7]
          "
              >
                INFORMATION
              </p>

              <div
                className="
            flex
            flex-col
            gap-[11px]
          "
              >
                <a
                  href="#reviews"
                  className="
              text-[9px]
              tracking-[0.10em]
              font-sans
              text-[#AFA9A1]
              hover:text-white
              transition-colors
              duration-300
            "
                >
                  REVIEWS
                </a>

                <a
                  href="#faq"
                  className="
              text-[9px]
              tracking-[0.10em]
              font-sans
              text-[#AFA9A1]
              hover:text-white
              transition-colors
              duration-300
            "
                >
                  FAQ
                </a>

                <a
                  href="#contact"
                  className="
              text-[9px]
              tracking-[0.10em]
              font-sans
              text-[#AFA9A1]
              hover:text-white
              transition-colors
              duration-300
            "
                >
                  CONTACT
                </a>

                <a
                  href="#newsletter"
                  className="
              text-[9px]
              tracking-[0.10em]
              font-sans
              text-[#AFA9A1]
              hover:text-white
              transition-colors
              duration-300
            "
                >
                  NEWSLETTER
                </a>
              </div>
            </div>
          </div>

          {/* =================================================
        DIVIDER
    ================================================= */}
          <div
            className="
        w-full
        h-[1px]
        bg-[#4A4742]
      "
          />

          {/* =================================================
        BOTTOM
    ================================================= */}
          <div
            className="
        min-h-[65px]
        flex
        flex-col
        md:flex-row
        items-center
        justify-between
        gap-[15px]
        py-[20px]
      "
          >
            {/* COPYRIGHT */}
            <p
              className="
          m-0
          text-[7px]
          tracking-[0.12em]
          uppercase
          font-sans
          text-[#88827A]
        "
            >
              © 2026 ELARA. ALL RIGHTS RESERVED.
            </p>

            {/* CENTER */}
            <p
              className="
          m-0
          text-[7px]
          tracking-[0.24em]
          uppercase
          font-sans
          text-[#88827A]
        "
            >
              MADE FOR THE MOMENTS THAT MATTER
            </p>

            {/* BACK TO TOP */}
            <a
              href="#home"
              className="
          text-[7px]
          tracking-[0.18em]
          uppercase
          font-sans
          text-[#B9B3AA]
          hover:text-white
          transition-colors
          duration-300
        "
            >
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
function ShopPage() {
  return (
    <main className="min-h-screen bg-[#F7F5F1] text-[#171311]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 w-full bg-white text-black border-b border-gray-100">
        <div className="w-full h-[68px] px-[20px] md:px-[28px] lg:px-[35px] flex items-center justify-between">
          {/* LOGO */}
          <a
            href="/"
            className="
              font-serif
              text-[20px]
              md:text-[21px]
              tracking-[0.20em]
              font-medium
              text-black
              whitespace-nowrap
              hover:opacity-60
              transition-opacity
              duration-300
            "
          >
            ELARA
          </a>

          {/* DESKTOP NAV */}
          <nav
            className="
              hidden
              lg:flex
              items-center
              gap-[32px]
              xl:gap-[38px]
              text-[9px]
              xl:text-[10px]
              tracking-[0.17em]
              font-sans
              font-semibold
              text-black
            "
          >
            <a
              href="/"
              className="text-black hover:opacity-60 transition-opacity duration-300"
            >
              HOME
            </a>

            <a
              href="/shop"
              className="text-black hover:opacity-60 transition-opacity duration-300"
            >
              SHOP
            </a>

            <a
              href="/our-fragrances"
              className="text-black hover:opacity-60 transition-opacity duration-300"
            >
              OUR FRAGRANCES
            </a>

            <a
              href="/#story"
              className="text-black hover:opacity-60 transition-opacity duration-300"
            >
              ABOUT
            </a>

            <a
              href="/#faq"
              className="text-black hover:opacity-60 transition-opacity duration-300"
            >
              FAQ
            </a>
          </nav>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-[18px] md:gap-[20px] text-black">
            <Search className="w-[17px] h-[17px] text-black stroke-[1.8] cursor-pointer" />

            <UserRound className="w-[16px] h-[16px] text-black stroke-[1.8] cursor-pointer" />

            <div className="relative cursor-pointer">
              <ShoppingCart className="w-[18px] h-[18px] text-black stroke-[1.8]" />

              <span
                className="
                  absolute
                  -right-[7px]
                  -top-[8px]
                  w-[13px]
                  h-[13px]
                  rounded-full
                  bg-black
                  text-white
                  text-[7px]
                  flex
                  items-center
                  justify-center
                  font-bold
                "
              >
                0
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* SHOP PAGE */}
      <Shop />
    </main>
  );
}
function App() {
  return (
    <Routes>

      {/* HOME */}
      <Route
        path="/"
        element={<HomeContent />}
      />

      {/* SHOP */}
      <Route
        path="/shop"
        element={<Shop />}
      />

      {/* OUR FRAGRANCES */}
      <Route
        path="/our-fragrances"
        element={<OurFragrancesPage />}
      />

      {/* ABOUT */}
      <Route
        path="/about"
        element={<About />}
      />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/checkout/success" element={<CheckoutSuccess />} />
      <Route path="/checkout/cancel" element={<CheckoutCancel />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/my-orders" element={<MyOrders />} />
      <Route path="/auth" element={<Auth />} />
    </Routes>
  );
}

export default App;
