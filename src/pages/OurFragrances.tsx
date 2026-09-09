import React from "react";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import Navbar from "../components/Navbar";

const products = [
    {
        name: "Sandalwood & Amber",
        category: "WARM COLLECTION",
        notes: "Amber · Vanilla · Rich Woods",
        image: "/candles/candle-7.jpg",
    },
    {
        name: "White Tea & Fig",
        category: "FRESH COLLECTION",
        notes: "Soft Citrus · White Tea · Fresh Fig",
        image: "/candles/candle-41.jpg",
    },
    {
        name: "Vanilla Woods",
        category: "SOFT COLLECTION",
        notes: "Warm Vanilla · Cedarwood · Musk",
        image: "/candles/candle-11.jpg",
    },
    {
        name: "Cedar & Moss",
        category: "EARTH COLLECTION",
        notes: "Wild Cedar · Green Moss · Botanicals",
        image: "/candles/candle-4.jpg",
    },
];

const collections = [
    {
        number: "01",
        title: "Warm & Cozy",
        text: "Amber, vanilla and woods made for slow evenings.",
    },
    {
        number: "02",
        title: "Fresh & Clean",
        text: "Soft citrus, tea and airy notes for everyday calm.",
    },
    {
        number: "03",
        title: "Earth & Green",
        text: "Cedar, moss and botanical notes inspired by nature.",
    },
];

export default function OurFragrances() {
    return (
        <div className="fragrance-page">
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap');

        :root {
          --cream: #f4efe6;
          --cream-light: #faf8f5;
          --green: #2c4a3e;
          --green-dark: #1f352c;
          --text: #22201c;
          --muted: #6b6359;
          --line: rgba(34,32,28,.14);
          --white: #fffdf9;
        }

        * {
          box-sizing: border-box;
        }

        .fragrance-page {
          background: var(--cream-light);
          color: var(--text);
          font-family: "DM Sans", Arial, sans-serif;
          overflow-x: hidden;
        }

        /* تثبيت الـ Navbar فوق مع منع أي مسافات فارغة مبالغ فيها */
        .nav-fixed-wrapper {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: var(--cream-light);
          box-shadow: 0 1px 3px rgba(0,0,0,0.03);
        }

        .fragrance-page a {
          color: inherit;
          text-decoration: none;
        }

        /* HERO */

        .fragrance-hero {
          height: calc(100vh - 80px);
          min-height: 550px;
          max-height: 720px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: var(--cream);
          overflow: hidden;
        }

        .hero-copy {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px 6vw;
        }

        .eyebrow {
          font-size: 11px;
          letter-spacing: .2em;
          font-weight: 600;
          color: var(--green);
          margin-bottom: 16px;
        }

        .hero-title {
          margin: 0 0 16px 0;
          max-width: 540px;
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(40px, 4.8vw, 68px);
          line-height: 1.08;
          font-weight: 400;
          color: var(--text);
        }

        .hero-title em {
          color: #8c735c;
          font-style: italic;
          margin-left: 10px;
        }

        .hero-text {
          max-width: 400px;
          margin: 0 0 24px 0;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .text-link {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding-bottom: 4px;
          border-bottom: 1px solid var(--text);
          font-size: 10px;
          letter-spacing: .15em;
          font-weight: 600;
          color: var(--text);
          transition: opacity 0.2s ease;
        }

        .text-link:hover {
          opacity: 0.7;
        }

        .text-link svg {
          width: 13px;
          height: 13px;
        }

        .hero-photo {
          position: relative;
          height: 100%;
          width: 100%;
          overflow: hidden;
          background: #2a2521;
        }

        .hero-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        .hero-photo-label {
          position: absolute;
          left: 24px;
          bottom: 24px;
          padding: 10px 14px;
          background: rgba(250,248,245,0.85);
          backdrop-filter: blur(4px);
          font-size: 9px;
          letter-spacing: .18em;
          color: var(--green);
          font-weight: 600;
        }

        /* INTRO */

        .intro {
          padding: 70px 8vw;
          text-align: center;
          background: var(--cream-light);
        }

        .intro-features {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 32px;
          margin-bottom: 24px;
          font-size: 10px;
          letter-spacing: .18em;
          font-weight: 600;
          color: var(--green);
        }

        .intro-features span {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .intro h2 {
          max-width: 680px;
          margin: 0 auto;
          font-family: "Playfair Display", Georgia, serif;
          font-weight: 400;
          font-size: clamp(26px, 3vw, 40px);
          line-height: 1.2;
        }

        .intro p {
          max-width: 500px;
          margin: 16px auto 0;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.7;
        }

        /* GREEN STORY */

        .green-story {
          background: var(--green);
          color: var(--white);
          min-height: 500px;
          padding: 90px 8vw;
          display: grid;
          grid-template-columns: .75fr 1.2fr .75fr;
          align-items: center;
          gap: 55px;
          position: relative;
        }

        .story-photo {
          height: 320px;
          overflow: hidden;
          border-radius: 4px;
        }

        .story-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .story-copy {
          text-align: center;
        }

        .story-copy .eyebrow {
          color: #d9e0d8;
          margin-bottom: 18px;
        }

        .story-copy h2 {
          margin: 0;
          font-family: "Playfair Display", Georgia, serif;
          font-weight: 400;
          font-size: clamp(31px, 3.3vw, 48px);
          line-height: 1.1;
        }

        .story-copy p {
          max-width: 390px;
          margin: 20px auto 28px;
          color: rgba(255,253,248,.75);
          font-size: 12px;
          line-height: 1.8;
        }

        .light-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 17px;
          border: 1px solid rgba(255,255,255,.55);
          font-size: 9px;
          letter-spacing: .16em;
          transition: background 0.2s ease;
        }

        .light-link:hover {
          background: rgba(255,255,255,0.1);
        }

        .light-link svg {
          width: 13px;
          height: 13px;
        }

        /* COLLECTIONS */

        .collections {
          padding: 95px 8vw 50px;
          background: var(--cream-light);
        }

        .section-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 43px;
          gap: 30px;
        }

        .section-head h2 {
          margin: 0;
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(34px, 4vw, 55px);
          font-weight: 400;
          line-height: 1;
        }

        .section-head p {
          max-width: 320px;
          margin: 0;
          color: var(--muted);
          font-size: 12px;
          line-height: 1.7;
        }

        .collection-list {
          border-top: 1px solid var(--line);
        }

        .collection-item {
          display: grid;
          grid-template-columns: 80px 1fr 1fr 35px;
          align-items: center;
          gap: 25px;
          min-height: 115px;
          border-bottom: 1px solid var(--line);
          transition: padding .25s ease, background .25s ease;
        }

        .collection-item:hover {
          padding: 0 20px;
          background: #f0ece4;
        }

        .collection-number {
          font-size: 10px;
          letter-spacing: .12em;
          color: var(--green);
        }

        .collection-title {
          font-family: "Playfair Display", Georgia, serif;
          font-size: 29px;
        }

        .collection-text {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.6;
          max-width: 310px;
        }

        .collection-arrow {
          width: 31px;
          height: 31px;
          border: 1px solid var(--line);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .collection-arrow svg {
          width: 14px;
        }

        /* PRODUCTS / SCENTS */

        .products-section {
          background: var(--cream-light);
          padding: 50px 7vw 85px;
        }

        .products-heading {
          text-align: center;
          margin-bottom: 35px;
        }

        .products-heading .eyebrow {
          margin-bottom: 10px;
        }

        .products-heading h2 {
          margin: 0;
          font-family: "Playfair Display", Georgia, serif;
          font-weight: 400;
          font-size: clamp(28px, 3.5vw, 45px);
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .product-card {
          min-width: 0;
        }

        .product-image {
          aspect-ratio: .88;
          overflow: hidden;
          background: #ded8cd;
          margin-bottom: 17px;
          border-radius: 4px;
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform .5s ease;
        }

        .product-card:hover .product-image img {
          transform: scale(1.045);
        }

        .product-category {
          color: var(--green);
          font-size: 8px;
          font-weight: 600;
          letter-spacing: .16em;
          margin-bottom: 6px;
        }

        .product-name {
          font-family: "Playfair Display", Georgia, serif;
          font-size: 18px;
          margin-bottom: 5px;
        }

        .product-notes {
          font-size: 11px;
          color: var(--muted);
          letter-spacing: 0.02em;
        }

        /* QUOTE */

        .quote-section {
          background: var(--cream-light);
          padding: 75px 10vw;
          text-align: center;
          border-top: 1px solid var(--line);
        }

        .quote-section blockquote {
          max-width: 820px;
          margin: 0 auto;
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(24px, 3vw, 42px);
          line-height: 1.2;
          font-weight: 400;
          color: var(--text);
        }

        .quote-section blockquote em {
          color: #8e765f;
        }

        .quote-credit {
          margin-top: 18px;
          color: var(--green);
          font-size: 9px;
          letter-spacing: .18em;
          font-weight: 600;
        }

        /* FOOTER */

        .footer {
          padding: 48px 8vw 30px;
          background: #292522;
          color: rgba(255,255,255,.8);
        }

        .footer-inner {
          max-width: 1400px;
          margin: 0 auto;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.2fr .7fr .7fr 1fr;
          gap: 50px;
        }

        .footer-brand {
          font-family: "Playfair Display", Georgia, serif;
          color: white;
          font-size: 30px;
          letter-spacing: .12em;
        }

        .footer p {
          max-width: 310px;
          margin: 13px 0 0;
          font-size: 11px;
          line-height: 1.7;
          color: rgba(255,255,255,.58);
        }

        .footer-column {
          display: flex;
          flex-direction: column;
          gap: 10px;
          font-size: 10px;
        }

        .footer-label {
          color: #c9b8a3;
          letter-spacing: .16em;
          margin-bottom: 5px;
          font-size: 8px;
        }

        .footer-bottom {
          margin-top: 45px;
          padding-top: 24px;
          border-top: 1px solid rgba(255,255,255,.12);
          display: flex;
          justify-content: space-between;
          gap: 20px;
          color: rgba(255,255,255,.4);
          font-size: 8px;
          letter-spacing: .12em;
        }

        /* TABLET & MOBILE */

        @media (max-width: 1100px) {
          .green-story {
            grid-template-columns: .8fr 1.2fr;
          }
          .green-story .story-photo:last-child {
            display: none;
          }
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 900px) {
          .fragrance-hero {
            height: auto;
            max-height: none;
            grid-template-columns: 1fr;
          }
          .hero-copy {
            padding: 40px 7vw;
          }
          .hero-photo {
            height: 400px;
          }
          .product-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 650px) {
          .hero-title {
            font-size: 40px;
          }
          .hero-photo {
            height: 320px;
          }
          .intro {
            padding: 50px 6vw;
          }
          .intro-features {
            flex-direction: column;
            gap: 10px;
          }
          .collections, .products-section {
            padding-left: 6vw;
            padding-right: 6vw;
          }
          .green-story {
            grid-template-columns: 1fr;
            padding: 55px 7vw;
          }
          .story-photo {
            height: 250px;
          }
          .green-story .story-photo:last-child {
            display: block;
          }
          .section-head {
            display: block;
          }
          .section-head p {
            margin-top: 18px;
          }
          .collection-item {
            grid-template-columns: 45px 1fr 30px;
            gap: 10px;
          }
          .collection-text {
            display: none;
          }
          .product-grid {
            gap: 12px;
          }
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 35px 25px;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 8px;
          }
        }
      `}</style>

            <div className="nav-fixed-wrapper">
                <Navbar />
            </div>

            <main>
                {/* HERO */}
                <section className="fragrance-hero">
                    <div className="hero-copy">
                        <div className="eyebrow">
                            ELARA CANDLES · OUR COLLECTION
                        </div>

                        <h1 className="hero-title">
                            Discover
                            <em>your scent.</em>
                        </h1>

                        <p className="hero-text">
                            Thoughtfully composed fragrances designed to make everyday
                            spaces feel warmer, calmer and more like home.
                        </p>

                        <a className="text-link" href="#collections">
                            EXPLORE THE COLLECTION
                            <ArrowUpRight />
                        </a>
                    </div>

                    <div className="hero-photo">
                        <img
                            src="/candles/candle-20.jpg"
                            alt="Elara candle collection"
                        />


                    </div>
                </section>

                {/* INTRO */}
                <section className="intro">
                    <div className="intro-features">
                        <span>✦ HAND POURED</span>
                        <span>·</span>
                        <span>SMALL BATCH</span>
                        <span>·</span>
                        <span>NATURAL WAX 🌿</span>
                    </div>

                    <h2>
                        A little ritual can change the feeling of a room.
                    </h2>

                    <p>
                        We create candles around moods rather than moments — from a
                        quiet morning to a slow evening at home.
                    </p>
                </section>

                {/* STORY */}
                <section className="green-story">
                    <div className="story-photo">
                        <img
                            src="/candles/candle-2.jpg"
                            alt="Elara candle in a calm interior"
                        />
                    </div>

                    <div className="story-copy">
                        <div className="eyebrow">
                            THE ELARA APPROACH
                        </div>

                        <h2>
                            Simple things.
                            <br />
                            Beautifully made.
                        </h2>

                        <p>
                            Natural wax, carefully balanced fragrance and understated
                            vessels come together to create candles you will actually
                            want to keep around.
                        </p>

                        <a className="light-link" href="#products">
                            DISCOVER ELARA
                            <ArrowRight />
                        </a>
                    </div>

                    <div className="story-photo">
                        <img
                            src="/candles/candle-3.jpg"
                            alt="Elara candle detail"
                        />
                    </div>
                </section>

                {/* COLLECTIONS */}
                <section className="collections" id="collections">
                    <div className="section-head">
                        <h2>Find your mood.</h2>

                        <p>
                            Three fragrance families, each created for a different kind
                            of atmosphere.
                        </p>
                    </div>

                    <div className="collection-list">
                        {collections.map((collection) => (
                            <a
                                className="collection-item"
                                href="#products"
                                key={collection.number}
                            >
                                <div className="collection-number">
                                    {collection.number}
                                </div>

                                <div className="collection-title">
                                    {collection.title}
                                </div>

                                <div className="collection-text">
                                    {collection.text}
                                </div>

                                <div className="collection-arrow">
                                    <ChevronRight />
                                </div>
                            </a>
                        ))}
                    </div>
                </section>

                {/* PRODUCTS / SCENTS */}
                <section className="products-section" id="products">
                    <div className="products-heading">
                        <div className="eyebrow">
                            SIGNATURE AROMAS
                        </div>

                        <h2>Our most loved scents.</h2>
                    </div>

                    <div className="product-grid">
                        {products.map((product) => (
                            <div
                                className="product-card"
                                key={product.name}
                            >
                                <div className="product-image">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                    />
                                </div>

                                <div className="product-category">
                                    {product.category}
                                </div>

                                <div className="product-name">
                                    {product.name}
                                </div>

                                <div className="product-notes">
                                    {product.notes}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* QUOTE */}
                <section className="quote-section">
                    <blockquote>
                        “The best spaces are not just seen. They are{" "}
                        <em>felt.</em>”
                    </blockquote>

                    <div className="quote-credit">
                        ELARA · CANDLE STUDIO
                    </div>
                </section>
            </main>

            {/* FOOTER */}
            <footer className="footer">
                <div className="footer-inner">
                    <div className="footer-grid">
                        <div>
                            <h3 className="footer-brand">
                                ELARA
                            </h3>

                            <p>
                                Sculptural candles, considered fragrances, and quiet
                                objects designed to bring warmth into everyday spaces.
                            </p>
                        </div>

                        <div className="footer-column">
                            <div className="footer-label">EXPLORE</div>
                            <a href="/">HOME</a>
                            <a href="/shop">SHOP</a>
                            <a href="#collections">COLLECTIONS</a>
                        </div>

                        <div className="footer-column">
                            <div className="footer-label">HELP</div>
                            <a href="/contact">CONTACT</a>
                            <a href="/shipping">SHIPPING</a>
                            <a href="/returns">RETURNS</a>
                        </div>

                        <div className="footer-column">
                            <div className="footer-label">FOLLOW</div>
                            <a href="#">INSTAGRAM</a>
                            <a href="#">TIKTOK</a>
                            <a href="#">PINTEREST</a>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>© 2026 ELARA. ALL RIGHTS RESERVED.</p>

                        <p>CRAFTED FOR SLOWER LIVING.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}