
import React, { useMemo, useState, useEffect } from "react";
import { Link, useParams } from "react-router";

import {
  ArrowLeft,
  Search,
  Bookmark,
  IndianRupee,
  Phone,
  X,
} from "lucide-react";

import { useCategories } from "../utils/categoryStore";

const Products = () => {
  const { id, subId } = useParams();

  const categories = useCategories();

  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [sortBy, setSortBy] = useState("default");

  // Image Preview State
  const [selectedImage, setSelectedImage] = useState(null);

  // FIND CATEGORY
  const category = categories.find((item) => item.id === id);

  // FIND SUBCATEGORY
  const selectedSubcategory = category?.subcategories?.find(
    (sub) => sub.id === subId
  );

  // GET PRODUCTS
  const products = useMemo(() => {
    if (!category) return [];

    if (subId === "all") {
      return category.products || [];
    }

    return selectedSubcategory?.products || [];
  }, [category, subId, selectedSubcategory]);

  // FILTER AND SORT PRODUCTS
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );

    if (sortBy === "name") {
      result = [...result].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    return result;
  }, [products, search, sortBy]);

  // CONSOLE CHECK
  useEffect(() => {
    console.log("Products Page Category:", category);
    console.log("Products Page Subcategory:", selectedSubcategory);
    console.log("Products Page Products:", products);
  }, [category, selectedSubcategory, products]);

  // WISHLIST
  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((item) => item !== productId)
        : [...prev, productId]
    );
  };

  const pageTitle =
    subId === "all" ? category?.title : selectedSubcategory?.title;

  // CATEGORY NOT FOUND
  if (!category || (subId !== "all" && !selectedSubcategory)) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#FFFAF5] px-4">
        <h2 className="text-xl font-semibold text-[#49372E]">
          Products Not Found
        </h2>

        <Link
          to="/"
          className="mt-4 rounded-lg bg-[#A65D42] px-5 py-2.5 text-sm text-white"
        >
          Back To Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFAF5]">

      {/* Category Header */}
      <div className="border-b border-[#E8D4C9] bg-[#F3E3D8]">
        <div className="mx-auto flex min-h-[58px] max-w-7xl items-center gap-3 px-4 sm:px-8">

          <Link
            to={subId === "all" ? "/" : `/category/${id}`}
            aria-label="Go back"
            className="shrink-0 text-[#A65D42] transition hover:text-[#49372E]"
          >
            <ArrowLeft size={23} strokeWidth={2.2} />
          </Link>

          <h1 className="min-w-0 flex-1 truncate text-[15px] font-semibold text-[#49372E] sm:text-lg">
            {pageTitle}
          </h1>

          <div className="flex shrink-0 items-center gap-4">

            <button
              aria-label="Wishlist"
              onClick={() =>
                alert(`You have ${wishlist.length} saved products.`)
              }
              className="text-[#A65D42] transition hover:scale-110"
            >
              <Bookmark size={21} />
            </button>

            <button
              aria-label="Price enquiry"
              onClick={() =>
                alert("Select a product to enquire about its price.")
              }
              className="text-[#A65D42] transition hover:scale-110"
            >
              <IndianRupee size={23} />
            </button>

          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-3 py-5 sm:px-8 sm:py-7">

        {/* Search */}
        <div className="relative mb-6 sm:mb-8">

          <Search
            size={21}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#80675C]"
          />

          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-[58px] w-full rounded-xl border border-[#E8D4C9] bg-white pl-12 pr-11 text-[15px] text-[#49372E] outline-none transition placeholder:text-[#A18B80] focus:border-[#A65D42] focus:ring-2 focus:ring-[#A65D42]/10 sm:h-[64px]"
          />

          {search && (
            <button
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#80675C]"
            >
              <X size={19} />
            </button>
          )}

        </div>

        {/* Product Count and Sorting */}
        <div className="mb-4 flex items-center justify-between gap-3">

          <p className="text-[13px] font-medium text-[#49372E] sm:text-sm">
            {filteredProducts.length} Products
          </p>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-[#E8D4C9] bg-white px-3 py-2 text-xs text-[#49372E] outline-none focus:border-[#A65D42] sm:text-sm"
          >
            <option value="default">Default Sorting</option>
            <option value="name">Name: A to Z</option>
          </select>

        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">

            {filteredProducts.map((product) => (

              <div
                key={product.id}
                className="group overflow-hidden rounded-xl border border-[#F0E3DA] bg-white shadow-[0_2px_9px_rgba(73,55,46,0.10)] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                {/* Product Image */}
                <div className="aspect-square w-full overflow-hidden bg-[#F3E3D8]">

                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    onClick={() => setSelectedImage(product)}
                    className="block h-full w-full cursor-zoom-in object-cover transition duration-500 group-hover:scale-105"
                  />

                </div>

                {/* Product Title */}
                <div className="px-2.5 pb-1 pt-3 sm:px-3">

                  <h2
                    title={product.title}
                    className="truncate text-[12px] font-semibold text-[#49372E] sm:text-sm"
                  >
                    {product.title}
                  </h2>

                  <p className="mt-1 text-[11px] font-medium text-[#A65D42]">
                    {product.price || ""}
                  </p>

                </div>

                {/* Product Actions */}
                <div className="flex items-center justify-between gap-1 px-2.5 pb-3 pt-2 sm:px-3">

                  {/* Bookmark */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Add to wishlist"
                    className="flex h-9 w-8 items-center justify-center text-[#A65D42] transition hover:scale-110"
                  >
                    <Bookmark
                      size={20}
                      strokeWidth={1.8}
                      fill={
                        wishlist.includes(product.id)
                          ? "#A65D42"
                          : "none"
                      }
                    />
                  </button>

                  {/* Price */}
                  <button
                    onClick={() =>
                      alert(
                        `${product.title}\n${
                          product.price || "Price on Request"
                        }`
                      )
                    }
                    aria-label="View price"
                    className="flex h-9 w-8 items-center justify-center text-[#A65D42] transition hover:scale-110"
                  >
                    <IndianRupee size={20} strokeWidth={2} />
                  </button>

                  {/* WhatsApp */}
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `Hello, I am interested in ${product.title}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Enquire on WhatsApp"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#20B52D] text-white transition hover:bg-[#159524]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6"
                      fill="currentColor"
                    >
                      <path d="M12.04 2a9.87 9.87 0 0 0-8.48 14.93L2.2 22l5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-3.08.8.82-3-.2-.31A8.18 8.18 0 1 1 12.04 20.1Zm4.49-6.13c-.25-.12-1.48-.73-1.71-.81-.23-.09-.4-.12-.57.12-.17.25-.65.81-.8.97-.15.17-.3.19-.55.06-.25-.12-1.05-.39-2-1.24-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.57-1.38-.78-1.89-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.12.17 1.77 2.7 4.29 3.78.6.26 1.07.42 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.61 1.69-1.2.21-.58.21-1.08.15-1.19-.06-.1-.23-.16-.48-.29Z" />
                    </svg>
                  </a>

                  {/* Phone */}
                  <a
                    href="tel:+910000000000"
                    aria-label="Call us"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#3985E8] text-white transition hover:bg-[#216BCB]"
                  >
                    <Phone size={19} fill="white" />
                  </a>

                </div>
              </div>

            ))}

          </div>

        ) : (

          /* Empty State */
          <div className="rounded-xl border border-dashed border-[#DCC8BA] bg-white px-4 py-14 text-center">

            <Search
              size={32}
              className="mx-auto mb-3 text-[#A65D42]"
            />

            <h3 className="text-lg font-semibold text-[#49372E]">
              No Products Found
            </h3>

            <p className="mt-2 text-sm text-[#9A8175]">
              Try another search or check back later.
            </p>

            {search && (
              <button
                onClick={() => setSearch("")}
                className="mt-4 rounded-lg bg-[#A65D42] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#874832]"
              >
                Clear Search
              </button>
            )}

          </div>

        )}

      </main>

      {/* IMAGE PREVIEW MODAL */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setSelectedImage(null)}
        >

          <button
            onClick={() => setSelectedImage(null)}
            className="absolute right-5 top-5 z-10 rounded-full bg-white p-2 text-[#49372E] shadow-lg transition hover:bg-[#F3E3D8]"
            aria-label="Close image"
          >
            <X size={24} />
          </button>

          <div
            className="flex max-h-[90vh] max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-h-[80vh] max-w-full rounded-xl object-contain"
            />

            <h2 className="mt-4 text-center text-base font-semibold text-white">
              {selectedImage.title}
            </h2>

          </div>

        </div>
      )}

    </div>
  );
};

export default Products;
