
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { AnimatePresence, motion } from "framer-motion";

import {
  SlidersHorizontal,
  ArrowRight,
} from "lucide-react";

import { useCategories } from "../utils/categoryStore";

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

  const categories = useCategories();

  const touchStart = useRef(0);
  const mouseStart = useRef(0);
  const isDragging = useRef(false);

  const location = useLocation();

  // CHECK DYNAMIC CATEGORIES
  useEffect(() => {
    console.log("Home Page Categories:", categories);
  }, [categories]);

  // SCROLL TO CATEGORY
  useEffect(() => {
    if (location.state?.scrollToCategory) {
      const timer = setTimeout(() => {
        document.getElementById("category")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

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

  // AUTO SLIDER
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // CHANGE SLIDE
  const changeSlide = (newIndex) => {
    if (newIndex === currentImage) return;

    setDirection(newIndex > currentImage ? 1 : -1);

    setCurrentImage(
      (newIndex + heroImages.length) % heroImages.length
    );
  };

  // TOUCH START - MOBILE
  const handleTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX;
  };

  // TOUCH END - MOBILE
  const handleTouchEnd = (e) => {
    const touchEnd = e.changedTouches[0].clientX;
    const difference = touchStart.current - touchEnd;

    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        changeSlide((currentImage + 1) % heroImages.length);
      } else {
        changeSlide(
          (currentImage - 1 + heroImages.length) % heroImages.length
        );
      }
    }
  };

  // MOUSE DRAG START
  const handleMouseDown = (e) => {
    mouseStart.current = e.clientX;
    isDragging.current = true;
  };

  // MOUSE DRAG END
  const handleMouseUp = (e) => {
    if (!isDragging.current) return;

    const difference = mouseStart.current - e.clientX;

    isDragging.current = false;

    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        changeSlide((currentImage + 1) % heroImages.length);
      } else {
        changeSlide(
          (currentImage - 1 + heroImages.length) % heroImages.length
        );
      }
    }
  };

  // CANCEL DRAG
  const handleMouseLeave = (e) => {
    if (!isDragging.current) return;

    handleMouseUp(e);
  };

  const activeSlide = heroImages[currentImage];

  return (
    <main className="min-h-screen overflow-hidden bg-[#FFFAF5] text-[#49372E]">

      {/* HERO IMAGE SLIDER */}
      <section className="px-0 pt-0 sm:px-5 sm:pt-5">

        <div className="relative mx-auto max-w-7xl overflow-hidden shadow-sm sm:rounded-2xl">

          <div
            className="relative w-full h-[260px] sm:h-[380px] md:h-[500px] lg:h-[600px] overflow-hidden cursor-grab active:cursor-grabbing select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
          >

            {/* SLIDER IMAGES */}
            <AnimatePresence initial={false} custom={direction}>
              <motion.img
                key={currentImage}
                src={activeSlide.image}
                alt={activeSlide.title}
                draggable="false"
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                custom={direction}
                transition={{
                  x: {
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
                className="absolute inset-0 h-full w-full object-cover pointer-events-none"
              />
            </AnimatePresence>

          </div>

        </div>

      </section>

      {/* CATEGORY SECTION */}
      <section
        id="category"
        className="scroll-mt-24 bg-[#FFFAF5] px-3 pb-14 pt-7 sm:px-6 sm:pb-20 sm:pt-10"
      >

        <div className="mx-auto max-w-7xl">

          {/* CATEGORY HEADER */}
          <div className="mb-6 flex items-center justify-between px-1 sm:mb-8">

            <div>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[3px] text-[#A65D42] sm:text-xs">
                Discover More
              </p>

              <h2 className="text-2xl font-bold text-[#49372E] sm:text-4xl">
                Our Categories
              </h2>

              <p className="mt-1 text-xs text-[#A67C67] sm:text-sm">
                Explore our exclusive collections
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-lg text-[#A65D42] sm:h-11 sm:w-11">
              <SlidersHorizontal size={24} />
            </div>

          </div>

          {/* CATEGORY GRID */}
          <div className="grid grid-cols-3 gap-x-2 gap-y-3 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-5 lg:grid-cols-4 xl:grid-cols-5">

            {categories.map((item, index) => {
              const hasSubcategories =
                item.subcategories &&
                item.subcategories.length > 0;

              const pageLink = hasSubcategories
                ? `/category/${item.id}`
                : `/category/${item.id}/all`;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{
                    once: true,
                    amount: 0.1,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: (index % 5) * 0.06,
                  }}
                >

                  <Link
                    to={pageLink}
                    className="group flex h-full min-w-0 flex-col overflow-hidden rounded-t-[22px] rounded-bl-[5px] rounded-br-[34px] border border-[#E8D4C9] bg-[#F3E3D8] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#A65D42] hover:shadow-md"
                  >

                    {/* CATEGORY IMAGE */}
                    <div className="aspect-[1.08/1] w-full overflow-hidden rounded-t-[20px] bg-white p-[3px] sm:p-1">

                      <img
                        src={item.image}
                        alt={item.title}
                        loading={index > 5 ? "lazy" : "eager"}
                        className="h-full w-full rounded-t-[17px] rounded-br-[25px] object-cover transition duration-500 group-hover:scale-105"
                      />

                    </div>

                    {/* CATEGORY TITLE */}
                    <div className="flex min-h-[66px] flex-1 items-center justify-center px-1.5 py-2 text-center sm:min-h-[78px] sm:px-3">

                      <h3 className="text-[11px] font-semibold leading-[1.45] tracking-[0.1px] text-[#49372E] sm:text-sm sm:leading-6">
                        {item.title}
                      </h3>

                    </div>

                  </Link>

                </motion.div>
              );
            })}

          </div>

          {/* BACK TO TOP */}
          <div className="mt-9 text-center">

            <button
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#A65D42] px-7 py-3 text-sm font-semibold text-white shadow-sm transition duration-300 hover:bg-[#8E4935]"
            >
              Back to Top
              <ArrowRight size={17} />
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}
