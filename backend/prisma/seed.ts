import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

const products = [
  {
    name: "Rose Veil",
    slug: "rose-veil",
    description: "A refined scented candle with a soft and elegant character.",
    scent: "Rose · Amber · Vanilla",
    price: 750,
    image:
      "https://cdn.shopify.com/s/files/1/0581/2358/3627/products/22-04-LITBYDREW-BEIGE-SINGLE-WICK-2048px.jpg?v=1672257465",
    fallback:
      "https://rowenhomes.com/cdn/shop/files/retreat-luxury-white-ceramic-lidded-scented-candle-geranium-orange-lavender-ylang-ylang-fragrance-heaven-scent-677091.jpg?v=1742837406&width=600",
    category: "SCENTED",
    stock: 25,
    featured: true,
  },

  {
    name: "Maison Blanc",
    slug: "maison-blanc",
    description: "A clean and sophisticated candle inspired by quiet interiors.",
    scent: "White Musk · Cotton · Sandalwood",
    price: 820,
    image:
      "https://rowenhomes.com/cdn/shop/files/retreat-luxury-white-ceramic-lidded-scented-candle-geranium-orange-lavender-ylang-ylang-fragrance-heaven-scent-677091.jpg?v=1742837406&width=600",
    fallback:
      "https://www.candletown.net/cdn/shop/files/scented-candle-off.png?v=1760507102",
    category: "SCENTED",
    stock: 25,
    featured: false,
  },

  {
    name: "Lumière",
    slug: "lumiere",
    description: "A warm signature fragrance wrapped in soft amber notes.",
    scent: "Vanilla · Cashmere · Amber",
    price: 940,
    image:
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_opt_1/e6366b138207425.6218b5325994c.jpg",
    fallback:
      "https://mayumigoods.com/cdn/shop/products/mattesandvessel_800e657f-be83-425d-99ce-d40c6dbb7704.png?v=1748136765",
    category: "SIGNATURE",
    stock: 20,
    featured: true,
  },

  {
    name: "Ivory House",
    slug: "ivory-house",
    description: "A serene composition inspired by bright, minimal interiors.",
    scent: "Linen · White Tea · Musk",
    price: 880,
    image:
      "https://static.wixstatic.com/media/b4c2aa_39255adc14254a23a7788ea3360807b4~mv2.jpg/v1/fit/w_500%2Ch_500%2Cq_90/file.jpg",
    fallback:
      "https://s.alicdn.com/@sc04/kf/H774e5559c1c84472b84934bb98d0e3efU/Luxury-White-Matte-Ceramic-Candle-Jar-Customized-Brushed-Gold-Metal-Lid-High-end-Porcelain-Scented-Candle-Vessel-for-Home-Decor.jpg",
    category: "SIGNATURE",
    stock: 20,
    featured: false,
  },

  {
    name: "Amber No. 05",
    slug: "amber-no-05",
    description: "A deep amber fragrance with a warm woody finish.",
    scent: "Amber · Cedar · Tonka",
    price: 890,
    image:
      "https://static.wixstatic.com/media/60cdf6_5fe366ddbb8844b0a3e1474fa9439a06~mv2.png/v1/fill/w_980%2Ch_1470%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/60cdf6_5fe366ddbb8844b0a3e1474fa9439a06~mv2.png",
    fallback:
      "https://m.media-amazon.com/images/I/41CACaz7q9L._AC_US750_.jpg",
    category: "SCENTED",
    stock: 25,
    featured: false,
  },

  {
    name: "Soft Smoke",
    slug: "soft-smoke",
    description: "A smoky and intimate fragrance balanced with soft woods.",
    scent: "Black Tea · Fig · Cedar",
    price: 960,
    image:
      "https://i.pinimg.com/originals/3d/09/80/3d09808242c08ad6a5a2ae358998adfc.jpg",
    fallback:
      "https://wa-no-kaori-incense.com/cdn/shop/collections/ChatGPT_Image_2026_5_11_14_25_53.png?v=1778477251",
    category: "SCENTED",
    stock: 20,
    featured: false,
  },

  {
    name: "Pure Form",
    slug: "pure-form",
    description: "A minimal unscented candle focused on natural wax and form.",
    scent: "Unscented · Natural Wax",
    price: 720,
    image:
      "https://www.candletown.net/cdn/shop/files/scented-candle-off.png?v=1760507102",
    fallback:
      "https://cdn.shopify.com/s/files/1/0581/2358/3627/products/22-04-LITBYDREW-BEIGE-SINGLE-WICK-2048px.jpg?v=1672257465",
    category: "MINIMAL",
    stock: 30,
    featured: false,
  },

  {
    name: "Golden Hour",
    slug: "golden-hour",
    description: "A warm, luminous fragrance created for slow evenings.",
    scent: "Birch · Amber · Fig",
    price: 990,
    image:
      "https://mayumigoods.com/cdn/shop/products/mattesandvessel_800e657f-be83-425d-99ce-d40c6dbb7704.png?v=1748136765",
    fallback:
      "https://static.wixstatic.com/media/60cdf6_5fe366ddbb8844b0a3e1474fa9439a06~mv2.png/v1/fill/w_980%2Ch_1470%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/60cdf6_5fe366ddbb8844b0a3e1474fa9439a06~mv2.png",
    category: "SIGNATURE",
    stock: 18,
    featured: true,
  },

  {
    name: "Maison Rose",
    slug: "maison-rose",
    description: "A romantic woody floral fragrance with a soft finish.",
    scent: "Rosewood · Musk · Vanilla",
    price: 850,
    image:
      "https://wa-no-kaori-incense.com/cdn/shop/collections/ChatGPT_Image_2026_5_11_14_25_53.png?v=1778477251",
    fallback:
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_opt_1/e6366b138207425.6218b5325994c.jpg",
    category: "SCENTED",
    stock: 22,
    featured: false,
  },

  {
    name: "Éclat",
    slug: "eclat",
    description: "A bright minimal fragrance with delicate citrus and tea notes.",
    scent: "Neroli · White Tea · Musk",
    price: 910,
    image:
      "https://s.alicdn.com/@sc04/kf/H774e5559c1c84472b84934bb98d0e3efU/Luxury-White-Matte-Ceramic-Candle-Jar-Customized-Brushed-Gold-Metal-Lid-High-end-Porcelain-Scented-Candle-Vessel-for-Home-Decor.jpg",
    fallback:
      "https://www.candletown.net/cdn/shop/files/scented-candle-off.png?v=1760507102",
    category: "MINIMAL",
    stock: 20,
    featured: false,
  },

  {
    name: "Velvet Amber",
    slug: "velvet-amber",
    description: "A rich signature fragrance with deep amber and oud tones.",
    scent: "Amber · Oud · Vanilla",
    price: 1050,
    image:
      "https://m.media-amazon.com/images/I/41CACaz7q9L._AC_US750_.jpg",
    fallback:
      "https://static.wixstatic.com/media/b4c2aa_39255adc14254a23a7788ea3360807b4~mv2.jpg/v1/fit/w_500%2Ch_500%2Cq_90/file.jpg",
    category: "SIGNATURE",
    stock: 15,
    featured: true,
  },

  {
    name: "Calme",
    slug: "calme",
    description: "A soft minimal fragrance designed for calm everyday rituals.",
    scent: "Cashmere · Linen · Musk",
    price: 790,
    image:
      "https://rowenhomes.com/cdn/shop/files/retreat-luxury-white-ceramic-lidded-scented-candle-geranium-orange-lavender-ylang-ylang-fragrance-heaven-scent-677091.jpg?v=1742837406&width=600",
    fallback:
      "https://s.alicdn.com/@sc04/kf/H774e5559c1c84472b84934bb98d0e3efU/Luxury-White-Matte-Ceramic-Candle-Jar-Customized-Brushed-Gold-Metal-Lid-High-end-Porcelain-Scented-Candle-Vessel-for-Home-Decor.jpg",
    category: "MINIMAL",
    stock: 25,
    featured: false,
  },
];

async function main() {
  console.log("Clearing old products...");

  await prisma.product.deleteMany();

  console.log("Creating ELARA products...");

  for (let i = 0; i < products.length; i++) {
    await prisma.product.create({
      data: {
        id: i + 1,
        ...products[i],
      },
    });
  }

  // Reset PostgreSQL auto-increment sequence
  // so the next new product starts at ID 13.
  await prisma.$executeRaw`
    SELECT setval(
      pg_get_serial_sequence('"Product"', 'id'),
      ${products.length},
      true
    );
  `;

  console.log(`Created ${products.length} products with IDs 1-${products.length}.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });