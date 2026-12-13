
import React, { useState } from "react";
import { Link, NavLink } from "react-router";
import {
  Search,
  ShoppingCart,
  UserRound,
  Flower2,
  Menu,
  X,
  ArrowRight,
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

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      {/* MAIN NAVBAR */}
      <div className="relative flex min-h-[78px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">

        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <Flower2 size={38} className="text-[#A98ABF]" />

          <div>
            <h1 className="font-serif text-2xl font-bold text-[#493451]">
              DecorNest
            </h1>

            <p className="text-[10px] tracking-wider text-[#817487]">
              Decorate · Celebrate · Enjoy
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-[#493451] text-white shadow-md"
                    : "text-[#493451] hover:bg-[#F0E8F5] hover:text-[#493451]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* DESKTOP RIGHT SIDE ICONS */}
        <div className="hidden items-center gap-5 xl:flex">

          <div className="flex items-center gap-2 rounded-full border border-[#E8D9EC] bg-[#F6F1FA] px-4 py-2.5 focus-within:border-[#B69ACB]">
            <Search size={19} className="text-[#493451]" />

            <input
              placeholder="Search products..."
              className="w-36 bg-transparent text-xs text-[#493451] outline-none placeholder:text-[#817487]"
            />
          </div>

          <button
            type="button"
            aria-label="Profile"
            className="text-[#493451] transition hover:text-[#A98ABF]"
          >
            <UserRound size={24} />
          </button>

          <button
            type="button"
            aria-label="Shopping cart"
            className="text-[#493451] transition hover:text-[#A98ABF]"
          >
            <ShoppingCart size={25} />
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0E8F5] text-[#493451] transition hover:bg-[#E8D9F0] lg:hidden"
        >
          {isOpen ? <X size={25} /> : <Menu size={27} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`absolute left-0 top-full z-50 w-full border-t border-[#EEE5F1] bg-white shadow-xl transition-all duration-300 ease-in-out lg:hidden ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-5 pb-6 pt-5 sm:px-8">

          {/* MOBILE SEARCH */}
        

          {/* MOBILE LINKS */}
          <nav className="flex flex-col gap-2">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-[#493451] text-white shadow-md"
                      : "text-[#493451] hover:bg-[#F0E8F5]"
                  }`
                }
              >
                {link.name}

                <ArrowRight size={16} />
              </NavLink>
            ))}
          </nav>


          {/* FOOTER TEXT */}
          <p className="mt-5 text-center text-[10px] tracking-widest text-[#A99EAA]">
            DECORATE · CELEBRATE · ENJOY
          </p>

        </div>
      </div>

    </header>
  );
}
