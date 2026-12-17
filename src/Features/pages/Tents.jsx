
import React, { memo, useMemo, useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  ArrowUpRight,
  Star,
  ShoppingBag,
  Tent,
  ShieldCheck,
  Truck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// CATEGORIES
const categories = [
  "All Tents",
  "Camping Tent",
  "Luxury Tent",
  "Wedding Tent",
  "Party Tent",
  "Glamping Tent",
];

const tentTypes = categories.slice(1);

const tentNames = [
  "Premium Family Camping Tent",
  "Luxury Outdoor Bell Tent",
  "Elegant Wedding Canopy",
  "Modern Garden Party Tent",
  "Waterproof Adventure Tent",
  "Royal Glamping Tent",
  "Classic Outdoor Shelter",
  "Premium Event Marquee",
  "Double Layer Camping Tent",
  "Elegant Celebration Pavilion",
  "Luxury Safari Tent",
  "Outdoor Festival Tent",
  "Spacious Family Shelter",
  "Bohemian Bell Tent",
  "Premium Garden Gazebo",
  "Waterproof Travel Tent",
  "Royal Wedding Pavilion",
  "Modern Pop Up Tent",
  "Luxury Resort Tent",
  "Outdoor Adventure Shelter",
];

const tentImages = [
  "photo-1478131143081-80f7f84ca84d",
  "photo-1504280390367-361c6d9f38f4",
  "photo-1473448912268-2022ce9509d8",
  "photo-1530789253388-582c481c54b0",
  "photo-1510312305653-8ed496efae75",
  "photo-1504851149312-7a075b496cc7",
  "photo-1448375240586-882707db888b",
  "photo-1464822759023-fed622ff2c3b",
  "photo-1472396961693-142e6e269027",
  "photo-1511497584788-876760111969",
  "photo-1500530855697-b586d89ba3ee",
  "photo-1470770841072-f978cf4d019e",
  "photo-1469474968028-56623f02e42e",
  "photo-1500534623283-312aade485b7",
  "photo-1501785888041-af3ef285b470",
  "photo-1518837695005-2083093ee35b",
  "photo-1470252649378-9c29740c9fa8",
  "photo-1500534314209-a25ddb2bd429",
  "photo-1476231682828-37e571bc172f",
];

// PRODUCT DATA
const products = Array.from({ length: 200 }, (_, index) => {
  const price = 2499 + ((index * 347) % 18000);

  return {
    id: index + 1,
    name: `${tentNames[index % tentNames.length]} ${Math.floor(index / 20) + 1}`,
    category: tentTypes[index % tentTypes.length],
    price,
    oldPrice: price + 1500 + ((index * 420) % 5000),
    rating: (4 + ((index % 10) / 10)).toFixed(1),
    image: `https://images.unsplash.com/${tentImages[index % tentImages.length]}?auto=format&fit=crop&w=700&q=80`,
    tag:
      index % 6 === 0
        ? "BEST SELLER"
        : index % 8 === 0
          ? "NEW ARRIVAL"
          : "",
  };
});

// ANIMATION
const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

// PRODUCT CARD
const ProductCard = memo(function ProductCard({ product }) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -5 }}
      className="group overflow-hidden rounded-2xl border border-[#E9DFEE] bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-[#493451]/10"
    >
      <div className="relative h-[245px] overflow-hidden bg-[#F0E8F5]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {product.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-[#493451] px-3 py-1.5 text-[9px] font-bold tracking-wider text-white">
            {product.tag}
          </span>
        )}

        <Link
          to="/tents"
          aria-label={`Explore ${product.name}`}
          className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-[#493451] opacity-0 shadow-md transition-all duration-300 hover:bg-[#493451] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ShoppingBag size={17} />
        </Link>
      </div>

      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A98ABF]">
            {product.category}
          </span>

          <span className="flex items-center gap-1 text-xs text-[#817487]">
            <Star
              size={13}
              fill="#D2B66F"
              className="text-[#D2B66F]"
            />
            {product.rating}
          </span>
        </div>

        <h3 className="line-clamp-2 min-h-[42px] text-sm font-semibold leading-5 text-[#34283A] transition-colors group-hover:text-[#8C6CA0]">
          {product.name}
        </h3>

        <div className="mt-4 flex items-center justify-between border-t border-[#F0E8F5] pt-4">
          <div>
            <p className="text-base font-bold text-[#493451]">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <p className="mt-0.5 text-xs text-[#A99EAD] line-through">
              ₹{product.oldPrice.toLocaleString("en-IN")}
            </p>
          </div>

          <Link
            to="/tents"
            aria-label={`View ${product.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F0E8F5] text-[#493451] transition-all hover:bg-[#493451] hover:text-white"
          >
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
});

// MAIN COMPONENT
const Tents = () => {
  const [activeCategory, setActiveCategory] = useState("All Tents");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 16;

  // FILTER AND SORT
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const categoryMatch =
        activeCategory === "All Tents" ||
        product.category === activeCategory;

      const searchMatch =
        `${product.name} ${product.category}`
          .toLowerCase()
          .includes(searchTerm.trim().toLowerCase());

      return categoryMatch && searchMatch;
    });

    if (sortBy === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [activeCategory, searchTerm, sortBy]);

  // PAGINATION
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const visibleProducts = useMemo(() => {
    const start = (currentPage - 1) * productsPerPage;

    return filteredProducts.slice(
      start,
      start + productsPerPage
    );
  }, [filteredProducts, currentPage]);

  // RESET PAGE WHEN FILTER CHANGES
  const handleCategory = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleSort = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  return (
    <main className="min-h-screen bg-[#FBF8FC] text-[#34283A]">

      {/* HERO */}
      <section className="relative min-h-[490px] overflow-hidden bg-[#493451]">
        <img
          src="https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=2000&q=85"
          alt="Outdoor camping tent"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#25182B]/90 via-[#493451]/65 to-transparent" />

        <div className="relative mx-auto flex min-h-[490px] max-w-7xl items-center px-5 py-20 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl text-white"
          >
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[3px] backdrop-blur-sm">
              <Tent size={15} />
              EXPLORE THE OUTDOORS
            </span>

            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Find Your Perfect
              <span className="block text-[#DCC9E8]">
                Outdoor Escape.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-white/80 sm:text-base">
              Discover beautifully designed tents for camping,
              celebrations, weddings and unforgettable outdoor experiences.
            </p>

            <a
              href="#tent-collection"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#DCC9E8] px-7 py-3.5 text-sm font-semibold text-[#493451] transition hover:bg-white"
            >
              Explore Collection
              <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="border-b border-[#E9DFEE] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 py-7 sm:grid-cols-3 sm:px-8 lg:px-12">
          {[
            {
              icon: ShieldCheck,
              title: "Quality Materials",
              desc: "Designed for lasting use",
            },
            {
              icon: Truck,
              title: "Reliable Delivery",
              desc: "Delivered to your doorstep",
            },
            {
              icon: Tent,
              title: "Multiple Designs",
              desc: "Find a style for every occasion",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F0E8F5] text-[#72577F]">
                <item.icon size={22} />
              </div>

              <div>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="mt-1 text-xs text-[#817487]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COLLECTION */}
      <section
        id="tent-collection"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12"
      >
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[3px] text-[#A98ABF]">
              OUR TENT COLLECTION
            </p>

            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Explore All Tents
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#817487]">
              From weekend camping to grand celebrations, find the right
              space for every occasion.
            </p>
          </div>

          <div className="text-sm text-[#817487]">
            Showing{" "}
            <span className="font-semibold text-[#493451]">
              {filteredProducts.length}
            </span>{" "}
            products
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="mb-7 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategory(category)}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-[#493451] text-white shadow-md"
                  : "border border-[#E9DFEE] bg-white text-[#817487] hover:border-[#A98ABF] hover:text-[#493451]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* SEARCH AND SORT */}
        <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A98ABF]"
            />

            <input
              type="search"
              placeholder="Search tents..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full rounded-full border border-[#E9DFEE] bg-white py-3 pl-11 pr-5 text-sm outline-none transition focus:border-[#A98ABF]"
            />
          </div>

          <div className="flex items-center gap-3">
            <SlidersHorizontal
              size={17}
              className="text-[#817487]"
            />

            <span className="text-xs text-[#817487]">
              Sort by:
            </span>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => handleSort(e.target.value)}
                className="appearance-none rounded-full border border-[#E9DFEE] bg-white py-3 pl-4 pr-10 text-xs font-medium outline-none"
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
              />
            </div>
          </div>
        </div>

        {/* PRODUCT GRID */}
        {visibleProducts.length > 0 ? (
          <motion.div
            key={currentPage}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.025 },
              },
            }}
            className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        ) : (
          <div className="py-20 text-center">
            <Tent
              size={42}
              className="mx-auto text-[#A98ABF]"
            />

            <h3 className="mt-4 text-xl font-semibold">
              No tents found
            </h3>

            <p className="mt-2 text-sm text-[#817487]">
              Try another search or category.
            </p>

            <button
              onClick={() => {
                setSearchTerm("");
                setActiveCategory("All Tents");
                setCurrentPage(1);
              }}
              className="mt-5 rounded-full bg-[#493451] px-6 py-3 text-sm text-white"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E9DFEE] bg-white text-[#493451] transition hover:bg-[#493451] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  className={`h-10 min-w-10 rounded-xl px-3 text-sm font-bold transition ${
                    currentPage === page
                      ? "bg-[#493451] text-white"
                      : "border border-[#E9DFEE] bg-white text-[#493451] hover:bg-[#F0E8F5]"
                  }`}
                >
                  {page}
                </button>
              )
            )}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E9DFEE] bg-white text-[#493451] transition hover:bg-[#493451] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </section>

      {/* BOTTOM BANNER */}
      <section className="px-5 pb-16 sm:px-8 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#493451] px-7 py-14 text-center text-white sm:px-12">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-16 h-64 w-64 rounded-full border border-white/10" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <p className="text-xs font-bold tracking-[3px] text-[#DCC9E8]">
              MAKE YOUR MOMENT SPECIAL
            </p>

            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold sm:text-4xl">
              The Perfect Space for Every Occasion
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
              Discover tents that bring comfort, style and beautiful
              memories to your special moments.
            </p>

            <a
              href="#tent-collection"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#DCC9E8] px-7 py-3.5 text-sm font-semibold text-[#493451] transition hover:bg-white"
            >
              Shop Tents
              <ArrowUpRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Tents;
