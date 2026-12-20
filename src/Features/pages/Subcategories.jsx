
import React, { useEffect } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { useCategories } from "../utils/categoryStore";

const Subcategories = () => {
  const { id } = useParams();

  // Get Dynamic Categories
  const categories = useCategories();

  // Find Selected Category
  const category = categories.find((item) => item.id === id);

  // Console Check
  useEffect(() => {
    console.log("Subcategories Page Category:", category);
    console.log(
      "Subcategories Page Subcategories:",
      category?.subcategories || []
    );
  }, [category]);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFAF5]">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#49372E]">
            Category Not Found
          </h2>

          <Link
            to="/"
            className="inline-block mt-4 text-[#A65D42] underline"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const subcategories = category.subcategories || [];

  return (
    <div className="min-h-screen bg-[#FFFAF5] px-4 sm:px-6 lg:px-10 py-8">

      {/* Header */}
      <div className="max-w-7xl mx-auto">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#80695C] hover:text-[#A65D42] transition"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="mt-7 mb-8">

          <p className="text-xs sm:text-sm uppercase tracking-[3px] text-[#A65D42] font-semibold">
            Explore Collection
          </p>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#49372E] mt-2">
            {category.title}
          </h1>

          <p className="text-sm sm:text-base text-[#8C796D] mt-3">
            Explore our exclusive collection and choose your preferred design.
          </p>

        </div>

        {/* Subcategories */}
        {subcategories.length > 0 ? (

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">

            {subcategories.map((sub) => (

              <Link
                key={sub.id}
                to={`/category/${id}/${sub.id}`}
                className="group bg-white rounded-t-[20px] rounded-bl-[5px] rounded-br-[30px] overflow-hidden border border-[#E8D4C9] hover:border-[#A65D42] transition-all duration-300 hover:-translate-y-1"
              >

                {/* Image */}
                <div className="relative aspect-[4/4.2] overflow-hidden bg-[#F3E3D8]">

                  <img
                    src={sub.image}
                    alt={sub.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60" />

                  <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#A65D42] group-hover:bg-[#A65D42] group-hover:text-white transition-all">
                    <ArrowRight size={17} />
                  </div>

                </div>

                {/* Content */}
                <div className="p-3 sm:p-4">

                  <h2 className="text-sm sm:text-base font-semibold text-[#49372E] group-hover:text-[#A65D42] transition-colors line-clamp-2">
                    {sub.title}
                  </h2>

                  <p className="text-xs text-[#9A8679] mt-2">
                    Explore Collection
                  </p>

                </div>

              </Link>

            ))}

          </div>

        ) : (

          <div className="text-center py-16">

            <h2 className="text-xl font-semibold text-[#49372E]">
              No Subcategories Available
            </h2>

            <Link
              to={`/category/${id}/all`}
              className="inline-block mt-4 px-6 py-3 rounded-full bg-[#49372E] text-white"
            >
              View Products
            </Link>

          </div>

        )}

      </div>
    </div>
  );
};

export default Subcategories;
