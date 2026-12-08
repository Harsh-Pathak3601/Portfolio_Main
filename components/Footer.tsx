"use client";

import React from "react";
import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaInstagram, FaEnvelope } from "react-icons/fa6";

export const Footer = () => {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const socials = [
    { name: "GitHub", icon: FaGithub, href: "https://github.com/Harsh-Pathak3601" },
    {
      name: "LinkedIn",
      icon: FaLinkedinIn,
      href: "https://linkedin.com/in/harsh-pathak-199503370",
    },
    { name: "Email", icon: FaEnvelope, href: "mailto:pathakharsh3601@gmail.com" },
    {
      name: "Instagram",
      icon: FaInstagram,
      href: "https://instagram.com/harsh._.pathak1905",
    },
  ];

  return (
    <footer className="w-full bg-[#352A28] text-[#F4EEE5] border-t-2 border-[#702C43] pt-14 pb-6 px-4 sm:px-6 lg:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Symmetrical 3-Column Top Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8 pb-10 border-b border-[#F4EEE5]/15">
          {/* Left: Monogram + Name + Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Link href="#home" className="group inline-flex items-center gap-3">
              <div className="w-8 h-8 border border-[#F4EEE5]/25 rounded-sm bg-[#702C43]/30 flex items-center justify-center group-hover:border-[#C58F91] transition-colors">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="w-4 h-4 text-[#F4EEE5]"
                >
                  <path strokeWidth="2.4" strokeLinecap="round" d="M7 4V20M17 4V20" />
                  <path
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    d="M7 12H12M17 12H15"
                    className="stroke-[#C58F91]"
                  />
                </svg>
              </div>
              <span className="font-serif font-bold text-2xl tracking-[0.22em] uppercase text-[#F4EEE5] group-hover:text-[#C58F91] transition-colors">
                HARSH
              </span>
            </Link>
            <p className="font-serif italic text-sm sm:text-base text-[#E6D5BE]/75 mt-2">
              Engineering resilient systems with architectural clarity.
            </p>
          </div>

          {/* Center: Tactile Socials */}
          <div className="flex items-center justify-center gap-3">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="p-3 border border-[#F4EEE5]/20 bg-[#F4EEE5]/[0.03] hover:border-[#C58F91] hover:bg-[#702C43] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_#C58F91] text-[#F4EEE5] rounded-sm transition-all duration-200"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>

          {/* Right: Nav */}
          <nav className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E6D5BE]/80 hover:text-[#C58F91] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Full-Width Monumental Halftone Dot-Matrix Display (HARSH) */}
        <div className="w-full pt-8 pb-2 select-none">
          <svg
            viewBox="0 0 1200 210"
            className="w-full h-auto"
            role="img"
            aria-label="HARSH"
          >
            <defs>
              <linearGradient id="halftone-warm-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F4EEE5" />
                <stop offset="55%" stopColor="#E6D5BE" />
                <stop offset="100%" stopColor="#C58F91" />
              </linearGradient>
              <pattern
                id="halftone-dot-grid"
                width="9"
                height="9"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="4.5" cy="4.5" r="3.1" fill="url(#halftone-warm-grad)" />
              </pattern>
              <mask id="halftone-name-mask">
                <text
                  x="50%"
                  y="175"
                  textAnchor="middle"
                  fill="white"
                  fontFamily="Inter, Arial Black, sans-serif"
                  fontWeight="900"
                  fontSize="205"
                  letterSpacing="36"
                >
                  HARSH
                </text>
              </mask>
            </defs>
            <rect
              width="1200"
              height="210"
              fill="url(#halftone-dot-grid)"
              mask="url(#halftone-name-mask)"
              opacity="0.95"
            />
          </svg>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
