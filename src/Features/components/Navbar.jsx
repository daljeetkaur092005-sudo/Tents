
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { motion, AnimatePresence } from "framer-motion";

import {
  Search,
  ShoppingCart,
  UserRound,
  Menu,
  X,
  House,
  Bookmark,
  CalendarDays,
  IndianRupee,
  Contact,
  Shapes,
  ChevronRight,
  Phone,
} from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  const navigate = useNavigate();
  const location = useLocation();

  const WHATSAPP_NUMBER = "918948875788";

  const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello, I am interested in NewPali Tents. Please share more details."
  )}`;

  const PRIMARY = "#A65D42";
  const SIDEBAR_BG = "#FFF5F0";
  const TEXT = "#49372E";
  const LIGHT = "#FFE5D2";

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Flowers", path: "/flowers" },
    { name: "Tents", path: "/tents" },
    { name: "Wedding Decor", path: "/wedding-decor" },
    { name: "Lighting", path: "/lighting" },
    { name: "Decor", path: "/decor" },
    { name: "Category", path: "/" },
  ];

  const sidebarLinks = [
    { name: "Home", path: "/", icon: House },
    { name: "Saved Shortlist", path: "/saved-shortlist", icon: Bookmark },
    { name: "Request Quote", path: "/contact", icon: IndianRupee },
    { name: "Contact Us", path: "/contact", icon: Contact },
    { name: "Category", path: "/", icon: Shapes },
  ];

  const closeMenu = () => setIsOpen(false);

  const goToCategory = (isMobile = false) => {
    setActiveLink("Category");

    if (isMobile) closeMenu();

    const scroll = () => {
      document.getElementById("category")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    };

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollToCategory: true } });
    } else {
      setTimeout(scroll, isMobile ? 350 : 0);
    }
  };

  const sidebarVariants = {
    hidden: { x: "-100%" },
    visible: {
      x: 0,
      transition: {
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: {
      x: "-100%",
      transition: { duration: 0.25 },
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: index * 0.06,
        duration: 0.3,
      },
    }),
  };

  const BrandName = ({ sidebar = false }) => (
    <Link
      to="/"
      onClick={() => {
        setActiveLink("Home");
        closeMenu();
      }}
      className="flex flex-col leading-none"
    >
      <span
        className={`font-serif font-bold tracking-tight text-white ${
          sidebar
            ? "text-[27px]"
            : "text-[22px] sm:text-[26px] lg:text-[29px]"
        }`}
      >
        NewPali
      </span>

      <span
        className={`mt-1 font-extrabold uppercase text-[#FFE5D2] ${
          sidebar
            ? "text-[13px] tracking-[6px]"
            : "text-[11px] tracking-[6px]"
        }`}
      >
        TENTS
      </span>
    </Link>
  );

  return (
    <>
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-[#8E4935] bg-[#A65D42] shadow-md">
        <div className="mx-auto flex h-[70px] max-w-[1600px] items-center justify-between px-3 sm:h-[72px] sm:px-6 lg:h-[76px] lg:px-10">

          {/* LEFT SIDE */}
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <motion.button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              whileTap={{ scale: 0.88 }}
              className="flex h-9 w-9 shrink-0 items-center justify-center text-white lg:hidden"
            >
              <Menu size={26} />
            </motion.button>

            <BrandName />
          </div>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                {link.name === "Category" ? (
                  <button
                    type="button"
                    onClick={() => goToCategory(false)}
                    className={`rounded-full px-3 py-2 text-sm font-medium transition-all ${
                      activeLink === "Category"
                        ? "bg-[#FFF5F0] text-[#A65D42]"
                        : "text-white hover:bg-[#914B35]"
                    }`}
                  >
                    Category
                  </button>
                ) : (
                  <Link
                    to={link.path}
                    onClick={() => setActiveLink(link.name)}
                    className={`rounded-full px-3 py-2 text-sm font-medium transition-all ${
                      activeLink === link.name
                        ? "bg-[#FFF5F0] text-[#A65D42]"
                        : "text-white hover:bg-[#914B35]"
                    }`}
                  >
                    {link.name}
                  </Link>
                )}
              </motion.div>
            ))}
          </nav>

          {/* RIGHT ICONS */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">

            <div className="hidden items-center gap-2 rounded-full border border-[#D99B7F] bg-[#914B35] px-3 py-2 xl:flex">
              <Search size={17} className="text-white" />
              <input
                placeholder="Search..."
                className="w-28 bg-transparent text-xs text-white outline-none placeholder:text-[#FFE5D2]"
              />
            </div>

            <Link
              to="/contact"
              aria-label="Project Planner"
              className="text-white transition hover:scale-110 hover:text-[#FFE5D2]"
            >
              <CalendarDays size={23} />
            </Link>

            <Link
              to="/saved-shortlist"
              aria-label="Saved Shortlist"
              className="text-white transition hover:scale-110 hover:text-[#FFE5D2]"
            >
              <Bookmark size={23} />
            </Link>

            <a
              href="tel:+91000000000"
              aria-label="Call us"
              className="hidden text-white transition hover:scale-110 sm:block"
            >
              <Phone size={24} />
            </a>

            {/* WHATSAPP BUTTON */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              title="Chat on WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:scale-110 hover:bg-[#1EBE5D]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="currentColor"
              >
                <path d="M12.04 2a9.87 9.87 0 0 0-8.48 14.93L2.2 22l5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-3.08.8.82-3-.2-.31A8.18 8.18 0 1 1 12.04 20.1Zm4.49-6.13c-.25-.12-1.48-.73-1.71-.81-.23-.09-.4-.12-.57.12-.17.25-.65.81-.8.97-.15.17-.3.19-.55.06-.25-.12-1.05-.39-2-1.24-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.57-1.38-.78-1.89-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.12.17 1.77 2.7 4.29 3.78.6.26 1.07.42 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.61 1.69-1.2.21-.58.21-1.08.15-1.19-.06-.1-.23-.16-.48-.29Z" />
              </svg>
            </a>

            <button
              type="button"
              aria-label="Shopping cart"
              className="hidden text-white transition hover:scale-110 lg:block"
            >
              <ShoppingCart size={22} />
            </button>

            <button
              type="button"
              aria-label="Profile"
              className="hidden text-white transition hover:scale-110 xl:block"
            >
              <UserRound size={22} />
            </button>

          </div>
        </div>
      </header>

      {/* MOBILE SIDEBAR */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 z-[60] bg-black/50 lg:hidden"
            />

            {/* SIDEBAR */}
            <motion.aside
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-y-0 left-0 z-[70] flex h-[100dvh] w-[310px] max-w-[88vw] flex-col overflow-hidden bg-[#FFF5F0] shadow-2xl lg:hidden"
            >

              {/* SIDEBAR HEADER */}
              <div className="relative flex h-[125px] min-h-[125px] shrink-0 flex-col justify-center border-b border-[#8E4935] bg-[#A65D42] px-6">
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#914B35] text-white transition hover:rotate-90"
                >
                  <X size={19} />
                </button>

                <BrandName sidebar />
              </div>

              {/* SIDEBAR LINKS */}
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#FFF5F0] px-4 py-5">
                <nav className="flex flex-col gap-2">
                  {sidebarLinks.map((link, index) => {
                    const Icon = link.icon;

                    return (
                      <motion.div
                        key={link.name}
                        custom={index}
                        variants={linkVariants}
                        initial="hidden"
                        animate="visible"
                      >
                        {link.name === "Category" ? (
                          <button
                            type="button"
                            onClick={() => goToCategory(true)}
                            className={`group flex min-h-[52px] w-full items-center justify-between rounded-lg px-4 text-left transition-all ${
                              activeLink === "Category"
                                ? "bg-[#A65D42] text-white"
                                : "text-[#49372E] hover:bg-[#F3E3D8]"
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <Icon size={20} strokeWidth={1.8} />
                              <span className="text-sm font-medium tracking-wide">
                                Category
                              </span>
                            </span>

                            <ChevronRight size={17} />
                          </button>
                        ) : (
                          <Link
                            to={link.path}
                            onClick={() => {
                              setActiveLink(link.name);
                              closeMenu();
                            }}
                            className={`group flex min-h-[52px] items-center justify-between rounded-lg px-4 transition-all ${
                              activeLink === link.name
                                ? "bg-[#A65D42] text-white"
                                : "text-[#49372E] hover:bg-[#F3E3D8]"
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <Icon size={20} strokeWidth={1.8} />
                              <span className="text-sm font-medium tracking-wide">
                                {link.name}
                              </span>
                            </span>

                            <ChevronRight
                              size={17}
                              className="transition group-hover:translate-x-1"
                            />
                          </Link>
                        )}
                      </motion.div>
                    );
                  })}
                </nav>

                {/* MOBILE WHATSAPP LINK */}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="mt-5 flex min-h-[50px] items-center justify-center gap-3 rounded-lg bg-[#25D366] px-4 text-sm font-semibold text-white transition hover:bg-[#1EBE5D]"
                >
                  <Phone size={19} />
                  Chat on WhatsApp
                </a>
              </div>

              {/* SIDEBAR FOOTER */}
              <div className="flex h-[65px] min-h-[65px] shrink-0 items-center justify-center border-t border-[#8E4935] bg-[#A65D42] px-4">
                <p className="text-center text-[11px] font-bold tracking-[3px] text-[#FFE5D2]">
                  NEWPALI TENTS
                </p>
              </div>

            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
