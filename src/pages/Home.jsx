
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { AnimatePresence, motion } from "framer-motion";

import {
  CalendarDays,
  SlidersHorizontal,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

// HERO SLIDER IMAGES
const heroImages = [
  {
    image: "/categories/imgone.webp",
    title: "Premium Tents",
  },
  {
    image: "/categories/imgtwo.webp",
    title: "Premium Decor",
  },
  {
    image: "/categories/imgfifteen.webp",
    title: "Elegant Decorations",
  },
  {
    image: "/categories/imgfive.webp",
    title: "Beautiful Celebrations",
  },
];

// CATEGORY DATA
const categories = [
  {
    title: "Shamiyana / Ceiling Mandap Designs",
    image: "/categories/imgone.webp",
    path: "/tents",
  },
  {
    title: "Fancy Ceiling / Zalar Ceiling Designs",
    image: "/categories/imgtwo.webp",
    path: "/decor",
  },
  {
    title: "Digital Printed Ceiling Designs",
    image: "/categories/imgthree.webp",
    path: "/decor",
  },
  {
    title: "Parda / Curtain Designs",
    image: "/categories/imgfour.webp",
    path: "/decor",
  },
  {
    title: "Scroll Designs",
    image: "/categories/imgfive.webp",
    path: "/decor",
  },
  {
    title: "Spandex Backdrops",
    image: "/categories/imgsix.webp",
    path: "/decor",
  },
  {
    title: "Entry Scroll Set",
    image: "/categories/imgseven.webp",
    path: "/decor",
  },
  {
    title: "Entry Gate / Entry Kamaan Designs",
    image: "/categories/imgeight.webp",
    path: "/decor",
  },
  {
    title: "Zalar / Scallop Zalar Designs",
    image: "/categories/imgone.webp",
    path: "/decor",
  },
  {
    title: "Counter Jul / Table Frill Designs",
    image: "/categories/imgtwo.webp",
    path: "/decor",
  },
  {
    title: "Table Cover Designs",
    image: "/categories/imgthree.webp",
    path: "/decor",
  },
  {
    title: "Chair Cover Designs",
    image: "/categories/imgfour.webp",
    path: "/decor",
  },
  {
    title: "Chair Bow / Cap Designs",
    image: "/categories/imgthirteen.webp",
    path: "/decor",
  },
  {
    title: "Cushion Cover Designs",
    image: "/categories/imgfourteen.webp",
    path: "/decor",
  },
  {
    title: "Fancy Items",
    image: "/categories/imgfifteen.webp",
    path: "/decor",
  },
  {
    title: "Gadla Cover Prints",
    image: "/categories/imgsixteen.webp",
    path: "/decor",
  },
  {
    title: "Flooring Net",
    image: "/categories/imgone.webp",
    path: "/decor",
  },
  {
    title: "Flower Panel Designs",
    image: "/categories/imgtwo.webp",
    path: "/decor",
  },
  {
    title: "Velvet Panel Designs",
    image: "/categories/imgthree.webp",
    path: "/decor",
  },
  {
    title: "5ft. Taiwan Prints",
    image: "/categories/imgfour.webp",
    path: "/decor",
  },
  {
    title: "6 ft. Taiwan Prints",
    image: "/categories/imgfive.webp",
    path: "/decor",
  },
  {
    title: "3D Digital Parda Prints",
    image: "/categories/imgsix.webp",
    path: "/decor",
  },
  {
    title: "Regular Mandap Decoration Fabric",
    image: "/categories/imgseven.webp",
    path: "/decor",
  },
  {
    title: "Printed Fabrics",
    image: "/categories/imgeight.webp",
    path: "/decor",
  },
  {
    title: "Fancy Fabrics",
    image: "/categories/imgone.webp",
    path: "/decor",
  },
  {
    title: "Plain & Printed Carpets",
    image: "/categories/imgtwo.webp",
    path: "/decor",
  },
];

// SLIDER ANIMATION
const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? "100%" : "-100%",
  }),

  center: {
    x: "0%",
  },

  exit: (direction) => ({
    x: direction > 0 ? "-100%" : "100%",
  }),
};

export default function Home() {
  const [currentImage, setCurrentImage] = useState(0);
  const [direction, setDirection] = useState(1);

  const location = useLocation();

  // CATEGORY NAVIGATION SCROLL
  useEffect(() => {
    if (location.state?.scrollToCategory) {
      const timer = setTimeout(() => {
        document.getElementById("category")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        // Clear navigation state
        window.history.replaceState(
          {
            ...window.history.state,
            usr: null,
          },
          ""
        );
      }, 150);

      return () => clearTimeout(timer);
    }
  }, [location]);

  // AUTO IMAGE SLIDER
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);

      setCurrentImage((prev) => {
        return (prev + 1) % heroImages.length;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const activeSlide = heroImages[currentImage];

  return (
    <main className="min-h-screen overflow-hidden bg-[#FFFAF5] text-[#49372E]">

      {/* ================================= */}
      {/* HERO IMAGE SLIDER */}
      {/* ================================= */}

      <section className="px-0 pt-0 sm:px-5 sm:pt-5">
        <div className="relative mx-auto max-w-7xl overflow-hidden shadow-sm sm:rounded-2xl">

          <div className="relative h-[260px] w-full overflow-hidden sm:h-[400px] lg:h-[520px]">

            <AnimatePresence initial={false} custom={direction}>
              <motion.img
                key={activeSlide.image}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: {
                    duration: 0.7,
                    ease: "easeInOut",
                  },
                }}
                src={activeSlide.image}
                alt={activeSlide.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>

          </div>
        </div>
      </section>

      {/* ================================= */}
      {/* PROJECT PLANNER */}
      {/* ================================= */}

      <section className="px-4 py-7 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-7xl">

          <Link
            to="/contact"
            className="group flex items-center gap-4 rounded-2xl border border-[#E8D4C9] bg-[#F3E3D8] p-5 shadow-sm transition duration-300 hover:border-[#A65D42] hover:shadow-md sm:gap-7 sm:p-8"
          >

            {/* ICON */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#A65D42] text-white sm:h-16 sm:w-16">
              <CalendarDays size={29} />
            </div>

            {/* TEXT */}
            <div className="flex-1">

              <h2 className="font-serif text-xl font-bold text-[#49372E] sm:text-3xl">
                Project Planner
              </h2>

              <p className="mt-1 text-sm leading-6 text-[#806454] sm:mt-2 sm:text-base">
                Build an event estimate and request a quote
              </p>

            </div>

            {/* ARROW */}
            <ChevronRight
              size={28}
              className="shrink-0 text-[#A65D42] transition duration-300 group-hover:translate-x-1"
            />

          </Link>

        </div>
      </section>

      {/* ================================= */}
      {/* CATEGORY SECTION */}
      {/* ================================= */}

      <section
        id="category"
        className="scroll-mt-24 bg-[#FFFAF5] px-3 pb-14 pt-5 sm:px-6 sm:pb-20 sm:pt-8"
      >

        <div className="mx-auto max-w-7xl">

          {/* CATEGORY HEADER */}

          <div className="mb-6 flex items-center justify-between px-1 sm:mb-8">

            <div>

              <h2 className="text-2xl font-bold text-[#49372E] sm:text-4xl">
                Category
              </h2>

              <p className="mt-1 text-xs text-[#A67C67] sm:text-sm">
                Explore our collections
              </p>

            </div>

            {/* FILTER ICON */}

            <button
              type="button"
              aria-label="Filter categories"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#A65D42] transition hover:bg-[#F3E3D8] sm:h-11 sm:w-11"
            >
              <SlidersHorizontal size={25} />
            </button>

          </div>

          {/* CATEGORY GRID */}

          <div className="grid grid-cols-3 gap-x-2 gap-y-3 sm:gap-x-4 sm:gap-y-5 lg:grid-cols-4 xl:grid-cols-5">

            {categories.map((item, index) => (

              <Link
                to={item.path}
                key={item.title}
                className="group flex min-w-0 flex-col overflow-hidden rounded-t-[22px] rounded-bl-[5px] rounded-br-[34px] border border-[#E8D4C9] bg-[#F3E3D8] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#A65D42] hover:shadow-md"
              >

                {/* CATEGORY IMAGE */}

                <div className="aspect-[1.08/1] w-full overflow-hidden rounded-t-[20px] bg-white p-[3px] sm:p-1">

                  <img
                    src={item.image}
                    alt={item.title}
                    loading={index > 5 ? "lazy" : "eager"}
                    className="h-full w-full rounded-t-[17px] rounded-br-[25px] object-cover transition duration-300 group-hover:scale-[1.03]"
                  />

                </div>

                {/* CATEGORY TITLE */}

                <div className="flex min-h-[66px] items-center justify-center px-1.5 py-2 text-center sm:min-h-[78px] sm:px-3">

                  <h3 className="text-[11px] font-medium leading-[1.45] tracking-[0.1px] text-[#49372E] sm:text-sm sm:leading-6">
                    {item.title}
                  </h3>

                </div>

              </Link>

            ))}

          </div>

          {/* EXPLORE BUTTON */}

          <div className="mt-9 text-center">

            <Link
              to="/tents"
              className="inline-flex items-center gap-2 rounded-full bg-[#A65D42] px-7 py-3 text-sm font-semibold text-white shadow-sm transition duration-300 hover:bg-[#8E4935]"
            >
              Explore All Categories

              <ArrowRight size={17} />

            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
