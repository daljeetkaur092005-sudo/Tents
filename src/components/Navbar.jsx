
import React, { useState } from "react";
import { Link, NavLink } from "react-router";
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

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Flowers", path: "/flowers" },
    { name: "Tents", path: "/tents" },
    { name: "Wedding Decor", path: "/wedding-decor" },
    { name: "Lighting", path: "/lighting" },
    { name: "Decor", path: "/decor" },
  ];

  const sidebarLinks = [
    { name: "Home", path: "/", icon: House },
    { name: "Saved Shortlist", path: "/saved-shortlist", icon: Bookmark },
    { name: "Project Planner", path: "/contact", icon: CalendarDays },
    { name: "Request Quote", path: "/contact", icon: IndianRupee },
    { name: "Contact Us", path: "/contact", icon: Contact },
    { name: "Category", path: "/", icon: Shapes },
  ];

  const closeMenu = () => setIsOpen(false);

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
      transition: { duration: 0.25, ease: "easeInOut" },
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
        ease: "easeOut",
      },
    }),
  };

  const BrandName = ({ sidebar = false }) => (
    <Link
      to="/"
      onClick={closeMenu}
      className="group flex flex-col leading-none"
    >
      <motion.span
        whileHover={{ scale: 1.02 }}
        className={`font-serif font-bold tracking-tight text-white ${
          sidebar
            ? "text-[26px]"
            : "text-[22px] sm:text-[26px] lg:text-[29px]"
        }`}
      >
        NewPali
      </motion.span>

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

      <header className="sticky top-0 z-50 border-b border-[#8E4935] bg-[#A65D42] shadow-sm">
        <div className="mx-auto flex h-[65px] max-w-[1600px] items-center justify-between px-3 sm:h-[70px] sm:px-6 lg:h-[76px] lg:px-10">

          {/* LEFT */}

          <div className="flex min-w-0 items-center gap-3 sm:gap-4">

            <motion.button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              whileTap={{ scale: 0.88 }}
              className="flex h-9 w-9 shrink-0 items-center justify-center text-white transition hover:text-[#F5D9C8] lg:hidden"
            >
              <Menu size={26} strokeWidth={2} />
            </motion.button>

            {/* BRAND */}

            <BrandName />
          </div>

          {/* DESKTOP NAVIGATION */}

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.3 }}
              >
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    `rounded-full px-3 py-2 text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-[#FFF5E9] text-[#A65D42]"
                        : "text-white hover:bg-white/15"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </motion.div>
            ))}
          </nav>

          {/* RIGHT ICONS */}

          <div className="flex shrink-0 items-center gap-3 sm:gap-5">

            {/* SEARCH */}

            <div className="hidden items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-2 xl:flex">
              <Search size={17} className="text-white" />
              <input
                placeholder="Search..."
                className="w-28 bg-transparent text-xs text-white outline-none placeholder:text-[#F5D9C8]"
              />
            </div>

            {/* PROJECT PLANNER */}

            <Link
              to="/contact"
              aria-label="Project Planner"
              className="text-white transition duration-300 hover:scale-110 hover:text-[#F5D9C8]"
            >
              <CalendarDays size={23} strokeWidth={2} />
            </Link>

            {/* SAVED */}

            <Link
              to="/saved-shortlist"
              aria-label="Saved Shortlist"
              className="text-white transition duration-300 hover:scale-110 hover:text-[#F5D9C8]"
            >
              <Bookmark size={23} strokeWidth={2} />
            </Link>

            {/* CALL */}

            <a
              href="tel:+910000000000"
              aria-label="Call us"
              className="hidden text-[#32B76A] transition duration-300 hover:scale-110 sm:block"
            >
              <Phone size={25} fill="currentColor" strokeWidth={1.5} />
            </a>

            {/* WHATSAPP */}

            <a
              href="https://wa.me/910000000000"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm transition duration-300 hover:scale-110"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.04 2a9.87 9.87 0 0 0-8.48 14.93L2.2 22l5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-3.08.8.82-3-.2-.31A8.18 8.18 0 1 1 12.04 20.1Zm4.49-6.13c-.25-.12-1.48-.73-1.71-.81-.23-.09-.4-.12-.57.12-.17.25-.65.81-.8.97-.15.17-.3.19-.55.06-.25-.12-1.05-.39-2-1.24-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.57-1.38-.78-1.89-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.12.17 1.77 2.7 4.29 3.78.6.26 1.07.42 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.61 1.69-1.2.21-.58.21-1.08.15-1.19-.06-.1-.23-.16-.48-.29Z" />
              </svg>
            </a>

            {/* CART */}

            <button
              type="button"
              aria-label="Shopping cart"
              className="hidden text-white transition duration-300 hover:scale-110 hover:text-[#F5D9C8] lg:block"
            >
              <ShoppingCart size={22} />
            </button>

            {/* PROFILE */}

            <button
              type="button"
              aria-label="Profile"
              className="hidden text-white transition duration-300 hover:scale-110 hover:text-[#F5D9C8] xl:block"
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
              transition={{ duration: 0.25 }}
              onClick={closeMenu}
              className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-[2px] lg:hidden"
            />

            {/* SIDEBAR */}

            <motion.aside
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed left-0 top-0 z-[70] flex h-[100dvh] w-[255px] max-w-[82vw] flex-col overflow-hidden bg-[#FFF5F0] shadow-2xl lg:hidden"
            >

              {/* SIDEBAR HEADER */}

              <div className="relative flex min-h-[105px] shrink-0 flex-col justify-center border-b border-[#8E4935] bg-[#A65D42] px-5 py-4">

                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition duration-300 hover:rotate-90 hover:bg-white/25"
                >
                  <X size={18} />
                </button>

                <BrandName sidebar />
              </div>

              {/* SIDEBAR LINKS */}

              <div className="flex-1 overflow-y-auto bg-[#FFF5F0] px-3 py-3">
                <nav className="flex flex-col gap-1.5">
                  {sidebarLinks.map((link, index) => {
                    const Icon = link.icon;

                    return (
                      <motion.div
                        key={`${link.name}-${index}`}
                        custom={index}
                        variants={linkVariants}
                        initial="hidden"
                        animate="visible"
                      >
                        <NavLink
                          to={link.path}
                          end={link.path === "/"}
                          onClick={closeMenu}
                          className={({ isActive }) =>
                            `group flex min-h-[46px] items-center justify-between rounded-lg px-3 transition-all duration-200 ${
                              isActive
                                ? "bg-[#A65D42] text-white shadow-sm"
                                : "text-[#49372E] hover:translate-x-1 hover:bg-[#F3E3D8]"
                            }`
                          }
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <Icon
                              size={19}
                              strokeWidth={1.8}
                              className="shrink-0"
                            />

                            <span className="truncate text-[13px] font-medium tracking-wide">
                              {link.name}
                            </span>
                          </div>

                          <ChevronRight
                            size={16}
                            strokeWidth={1.8}
                            className="shrink-0 text-current opacity-50 transition-transform duration-200 group-hover:translate-x-1"
                          />
                        </NavLink>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              {/* SIDEBAR FOOTER */}

              <div className="shrink-0 border-t border-[#E8C9BB] bg-[#A65D42] px-4 py-3">
                <p className="text-center text-[10px] font-bold tracking-[3px] text-[#FFE5D2]">
                  NEWPALI TENT
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
