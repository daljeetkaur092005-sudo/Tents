
import React, { memo, useMemo, useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Star,
  ArrowRight,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

// Image collection
const imageIds = [
  "1490750967868-88aa4486c946",
  "1525310072745-f49212b5ac6d",
  "1499002238440-d264edd596ec",
  "1523438885200-e635ba2c371e",
  "1518895949257-7621c3c786d7",
  "1508610048659-a06b669e3321",
  "1501004318641-b39e6451bec6",
  "1497250681960-ef046c08a56e",
  "1487530811176-3780de880c2d",
  "1496065187959-7f07b8353c55",
  "1504198322253-cfa87a0ff25f",
  "1526045478516-99145907023c",
  "1502747810306-8d0c1f8c2f5c",
  "1519741497674-611481863552",
  "1519225421980-715cb0215aed",
  "1511795409834-ef04bbd61622",
  "1464366400600-7168b8af9bc3",
  "1511285560929-80b456fea0bc",
  "1507504031003-b417219a0fde",
  "1478131143081-80f7f84ca84d",
  "1510798831971-661eb04b3739",
  "1504280390367-361c6d9f38f4",
  "1504851149312-7a075b496cc7",
  "1513506003901-1e6a229e2d15",
  "1507473885765-e6ed057f782c",
  "1519710164239-da123dc03ef4",
  "1493663284031-b7e3aefcae8e",
  "1505693416388-ac5ce068fe85",
  "1600210492486-724fe5c67fb0",
  "1600607687939-ce8a6c25118c",
  "1600566753086-00f18fb6b3ea",
];

// Product data
const productData = [
  { name: "Elegant Rose Bouquet", category: "Artificial Flowers", price: 749 },
  { name: "Pink Floral Arrangement", category: "Flower Collection", price: 599 },
  { name: "White Orchid Collection", category: "Premium Flowers", price: 849 },
  { name: "Luxury Floral Decor", category: "Home Decor", price: 1299 },
  { name: "Beautiful Garden Flowers", category: "Artificial Flowers", price: 999 },
  { name: "Premium Flower Set", category: "Flower Collection", price: 1499 },
  { name: "Classic Flower Bouquet", category: "Flower Collection", price: 899 },
  { name: "Modern Floral Arrangement", category: "Home Decor", price: 1199 },
  { name: "Luxury Wedding Flowers", category: "Wedding Decor", price: 1699 },
  { name: "Elegant Wedding Setup", category: "Wedding Decor", price: 1999 },
  { name: "Premium Outdoor Tent", category: "Tent Collection", price: 8999 },
  { name: "Garden Party Tent", category: "Tent Collection", price: 6499 },
  { name: "Wedding Canopy Decor", category: "Wedding Decor", price: 2499 },
  { name: "Decorative Fairy Lights", category: "Lighting", price: 599 },
  { name: "Elegant Home Decoration", category: "Home Decor", price: 1499 },
];

// Generate 150 products
const products = Array.from({ length: 150 }, (_, index) => {
  const item = productData[index % productData.length];

  return {
    id: index + 1,
    ...item,
    image: `https://images.unsplash.com/photo-${imageIds[index % imageIds.length]}?auto=format&fit=crop&w=700&q=80`,
  };
});

// Product Card
const ProductCard = memo(function ProductCard({ product }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -5 }}
      className="group overflow-hidden rounded-2xl border border-[#EEE5F1] bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-[#493451]/10"
    >
      <div className="relative h-64 overflow-hidden bg-[#F0E8F5]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#493451]">
          NEW COLLECTION
        </span>

        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#493451]/80 text-[10px] font-semibold text-white">
          {String(product.id).padStart(2, "0")}
        </span>

        <Link
          to="/decor"
          aria-label={`Explore ${product.name}`}
          className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#493451] opacity-0 shadow-lg transition-all duration-300 hover:bg-[#493451] hover:text-white group-hover:opacity-100"
        >
          <ShoppingBag size={19} />
        </Link>
      </div>

      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-[#A98ABF]">
            {product.category}
          </span>

          <div className="flex items-center gap-1 text-[#C18B55]">
            <Star size={12} fill="currentColor" />
            <span className="text-xs font-semibold text-[#817487]">
              4.8
            </span>
          </div>
        </div>

        <h3 className="font-serif text-lg font-bold text-[#493451] transition-colors group-hover:text-[#A98ABF]">
          {product.name}
        </h3>

        <div className="mt-4 flex items-center justify-between border-t border-[#F0E8F5] pt-4">
          <div>
            <span className="text-lg font-bold text-[#493451]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            <p className="mt-0.5 text-[10px] text-[#A99EAA]">
              Inclusive of product price
            </p>
          </div>

          <Link
            to="/decor"
            className="flex items-center gap-1 text-xs font-bold text-[#493451] transition hover:text-[#A98ABF]"
          >
            Explore
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
});

// Main Page
export default function AllProducts() {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  // Categories
  const categories = useMemo(
    () => ["All", ...new Set(products.map((item) => item.category))],
    []
  );

  // Filter and Sort Products
  const filteredProducts = useMemo(() => {
    let result =
      category === "All"
        ? products
        : products.filter((item) => item.category === category);

    if (sort === "low") {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [category, sort]);

  // Filter functions
  const changeCategory = (value) => {
    setCategory(value);
  };

  const changeSort = (value) => {
    setSort(value);
  };

  return (
    <main className="min-h-screen bg-[#FBF8FC]">

      {/* IMAGE HERO SECTION */}
      <section className="relative overflow-hidden bg-[#493451]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#493451] via-[#493451]/95 to-[#493451]/35" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:px-12 lg:py-24">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 max-w-xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#E8D9F0]">
              <Sparkles size={15} />
              THE DECORNEST COLLECTION
            </span>

            <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Make Every
              <span className="block italic text-[#DCC8E9]">
                Moment Beautiful
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
              Discover flowers, elegant tents and thoughtful decor pieces
              that bring a little more beauty to your home and celebrations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#all-products"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#493451] transition hover:bg-[#E8D9F0]"
              >
                Shop Collection
                <ArrowRight size={17} />
              </a>

              <div className="text-sm text-white/80">
                <span className="block text-xl font-bold text-white">
                  150+
                </span>
                Curated products
              </div>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -inset-4 rounded-[2rem] border border-white/20" />

            <div className="relative h-[280px] overflow-hidden rounded-[1.7rem] shadow-2xl sm:h-[380px] lg:h-[420px]">
              <img
                src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=90"
                alt="Beautiful floral arrangement and decor"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#25172D]/45 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 rounded-2xl border border-white/30 bg-white/90 px-5 py-3 backdrop-blur-md">
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#A98ABF]">
                  STYLE YOUR SPACE
                </p>

                <p className="mt-1 font-serif text-lg font-bold text-[#493451]">
                  Little details, lovely moments.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* PRODUCTS */}
      <section
        id="all-products"
        className="px-5 py-14 sm:px-8 lg:px-12 lg:py-16"
      >
        <div className="mx-auto max-w-7xl">

          {/* TITLE AND FILTERS */}
          <div className="mb-7 flex flex-col justify-between gap-5 border-b border-[#E9DFED] pb-5 lg:flex-row lg:items-center">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A98ABF]">
                Find Something Special
              </p>

              <h2 className="mt-2 font-serif text-2xl font-bold text-[#493451] sm:text-3xl">
                All Products
              </h2>

              <p className="mt-1 text-xs text-[#817487]">
                Showing {filteredProducts.length} of {filteredProducts.length} products
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">

              {/* CATEGORY FILTER */}
              <div className="flex items-center gap-2 rounded-xl border border-[#E9DFED] bg-white px-3 py-2.5">
                <SlidersHorizontal
                  size={16}
                  className="text-[#493451]"
                />

                <select
                  value={category}
                  onChange={(e) => changeCategory(e.target.value)}
                  className="max-w-[160px] bg-transparent text-xs font-semibold text-[#493451] outline-none"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* SORT FILTER */}
              <select
                value={sort}
                onChange={(e) => changeSort(e.target.value)}
                className="rounded-xl border border-[#E9DFED] bg-white px-4 py-3 text-xs font-semibold text-[#493451] outline-none"
              >
                <option value="default">Default Sorting</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* PRODUCT GRID */}
          {filteredProducts.length > 0 ? (
            <motion.div
              key={`${category}-${sort}`}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.035,
                  },
                },
              }}
              className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </motion.div>
          ) : (
            <div className="py-20 text-center">
              <ShoppingBag
                size={35}
                className="mx-auto text-[#A98ABF]"
              />

              <h3 className="mt-4 text-xl font-bold text-[#493451]">
                No Products Found
              </h3>
            </div>
          )}

          {/* BOTTOM SECTION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 rounded-3xl bg-[#F0E8F5] px-6 py-12 text-center"
          >
            <Sparkles
              size={28}
              className="mx-auto text-[#A98ABF]"
            />

            <h2 className="mt-4 font-serif text-2xl font-bold text-[#493451] sm:text-3xl">
              Find Something Beautiful
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#817487]">
              Explore our collection and bring more beauty to your
              celebrations and everyday spaces.
            </p>

            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#493451] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#62466D]"
            >
              Back To Home
              <ArrowRight size={17} />
            </Link>
          </motion.div>

        </div>
      </section>
    </main>
  );
}
