"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export const Navbar = ({
  navItems,
  className,
}: {
  navItems: { name: string; link: string }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState("Home");
  const [isOpen, setIsOpen] = useState(false);

  // Scroll-spy tracking across sections
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.link.replace("#", ""));

    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActive(navItems[i].name);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  const handleNavClick = (name: string, link: string) => {
    setActive(name);
    setIsOpen(false);
    const id = link.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full bg-[#F4EEE5]/95 backdrop-blur-md border-b border-[#352A28]/20",
        className
      )}
    >
      {/* 1. Top Scroll-Progress Thread */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#702C43] origin-left z-50 pointer-events-none"
        style={{ scaleX: scrollYProgress }}
      />

      {/* 2. Double-Ruled Masthead */}
      <div className="w-full border-b border-[#352A28]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          {/* 3. Left Brand Wordmark */}
          <Link
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("Home", "#home");
            }}
            className="group flex items-center gap-3 outline-none shrink-0"
          >
            <div className="relative">
              <div className="relative flex items-center justify-center w-10 h-10 border border-[#352A28]/25 rounded-xl bg-[#E6D5BE]/45 group-hover:border-[#702C43] transition-colors duration-300">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="w-6 h-6 text-[#352A28] group-hover:text-[#702C43] transition-colors duration-300"
                >
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    d="M7 4V20"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeInOut" }}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    d="M17 4V20"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeInOut" }}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    d="M7 12H12M17 12H15"
                    className="stroke-[#702C43]"
                  />
                </svg>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-[#352A28] font-bold tracking-[0.25em] text-xl leading-none transition-all duration-300 group-hover:tracking-[0.35em] group-hover:text-[#702C43]">
                HARSH
              </span>
              <div className="flex items-center gap-1 mt-1">
                <div className="h-[1px] w-full bg-gradient-to-r from-[#702C43] to-transparent" />
                <div className="h-1 w-1 rounded-full bg-[#702C43] animate-pulse" />
              </div>
            </div>
          </Link>

          {/* 4. Center Hanging Bookmark Ribbon Tabs */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center h-full gap-1 lg:gap-2"
          >
            {navItems.map((item) => {
              const isActive = active === item.name;
              return (
                <a
                  key={item.name}
                  href={item.link}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.name, item.link);
                  }}
                  className={cn(
                    "relative h-full flex items-center px-3.5 lg:px-4 uppercase tracking-[0.14em] text-xs font-semibold transition-colors duration-200",
                    isActive
                      ? "text-[#F4EEE5]"
                      : "text-[#352A28]/75 hover:text-[#702C43]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-bookmark"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-x-0 top-0 -bottom-2.5 bg-[#702C43] bookmark-ribbon -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </a>
              );
            })}
          </nav>

          {/* 5. Right Chamfered Action Button + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/Harsh_Pathak_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#352A28] hover:bg-[#702C43] text-[#F4EEE5] font-mono text-xs font-medium uppercase tracking-[0.12em] chamfer-btn transition-colors duration-200"
            >
              <span>Resume</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="md:hidden p-2 border border-[#352A28]/25 rounded-sm text-[#352A28] hover:border-[#702C43] hover:text-[#702C43] transition-colors"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* 6. Responsive Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden w-full bg-[#F4EEE5] border-b border-[#352A28]/20 max-h-[calc(100vh-4.5rem)] overflow-y-auto"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navItems.map((item, idx) => {
                const isActive = active === item.name;
                return (
                  <a
                    key={item.name}
                    href={item.link}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.name, item.link);
                    }}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 border rounded-sm uppercase tracking-[0.14em] text-xs font-semibold transition-all",
                      isActive
                        ? "bg-[#702C43] text-[#F4EEE5] border-[#702C43]"
                        : "bg-[#F4EEE5] text-[#352A28] border-[#352A28]/15 hover:border-[#702C43] hover:text-[#702C43]"
                    )}
                  >
                    <span>{item.name}</span>
                    <span className="font-mono text-[10px] opacity-70 tabular-nums">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}

              <a
                href="/Harsh_Pathak_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 py-3 bg-[#352A28] hover:bg-[#702C43] text-[#F4EEE5] font-mono text-xs font-medium uppercase tracking-[0.14em] chamfer-btn transition-colors"
              >
                <span>Resume</span>
                <span>↗</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
