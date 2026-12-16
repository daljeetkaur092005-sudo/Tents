
import React, { useEffect, useState } from "react";
import { Outlet } from "react-router";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashLayout() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Main Website */}
      <div className="min-h-screen">
        <Outlet />
      </div>

      {/* Splash Screen */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#A65D42]"
          >
            <div className="text-center px-5">

              {/* Brand Animation */}
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                <p className="text-[#F5EBDD] text-xs tracking-[6px] mb-5">
                  WELCOME TO
                </p>

                <h1 className="text-4xl sm:text-6xl font-serif font-bold text-[#FFF5E9] tracking-wide">
                  NewPali Tents
                </h1>

                <p className="text-[#F5D9C8] text-xs sm:text-sm tracking-[4px] mt-5">
                  PREMIUM TENT COLLECTION
                </p>
              </motion.div>

              {/* Divider */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 65 }}
                transition={{ duration: 1, delay: 0.7 }}
                className="h-[2px] bg-[#F5EBDD] mx-auto mt-8"
              />

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-[#FFF0E1] text-xs tracking-widest mt-6"
              >
                LUXURY • COMFORT • ELEGANCE
              </motion.p>

              {/* Loading line */}
              <div className="w-36 h-[2px] bg-[#F5D9C8]/40 mx-auto mt-10 overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                  className="h-full w-full bg-[#FFF5E9]"
                />
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
