"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, LayoutGrid, Layers } from "lucide-react";
import { FaGithub, FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { projects } from "@/data";

export const RecentProjects = () => {
  const [viewMode, setViewMode] = useState<"stack" | "grid">("stack");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % projects.length);
  const handlePrev = () =>
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const distance = touchStart - touchEnd;
    if (distance > 50) handleNext();
    else if (distance < -50) handlePrev();
    setTouchStart(null);
  };

  const ProjectCard = ({ item, index }: { item: any; index: number }) => {
    const num = String(index + 1).padStart(2, "0");

    return (
      <article className="group relative flex flex-col justify-between bg-[#352A28] border border-[#F4EEE5]/20 rounded-sm p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#702C43] hover:shadow-[6px_6px_0px_0px_#702C43] w-full">
        <div>
          {/* Top Index */}
          <div className="flex items-start justify-between gap-4 mb-5">
            <span className="font-serif italic text-4xl sm:text-5xl font-semibold text-[#C58F91] leading-none tabular-nums">
              {num}
            </span>
          </div>

          {/* Project Preview Frame */}
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#F4EEE5]/15 bg-[#E6D5BE]/10 rounded-sm mb-6">
            <img
              src={item.img}
              alt={item.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>

          {/* Title with Mobile Inline Chevrons */}
          <div className="flex items-center justify-between gap-2 w-full mb-3">
            {viewMode === "stack" && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="sm:hidden p-1.5 text-[#C58F91] active:scale-75 transition-transform shrink-0"
                aria-label="Previous project"
              >
                <FaChevronLeft size={18} />
              </button>
            )}

            <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[#F4EEE5] group-hover:text-[#C58F91] transition-colors tracking-tight flex-1 text-center sm:text-left">
              {item.title}
            </h3>

            {viewMode === "stack" && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="sm:hidden p-1.5 text-[#C58F91] active:scale-75 transition-transform shrink-0"
                aria-label="Next project"
              >
                <FaChevronRight size={18} />
              </button>
            )}
          </div>

          <p className="font-sans text-sm text-[#E6D5BE]/80 leading-relaxed mb-6 line-clamp-3">
            {item.des}
          </p>
        </div>

        <div>
          {/* Tech Stack Tags with Icons */}
          <div className="flex flex-wrap gap-2 mb-6">
            {item.iconLists?.map((icon: string, i: number) => (
              <div
                key={i}
                className="flex items-center gap-1.5 px-3 py-1 bg-[#F4EEE5]/5 border border-[#F4EEE5]/15 rounded-sm"
              >
                <img
                  src={icon}
                  alt={item.techNames ? item.techNames[i] : "tech"}
                  loading="lazy"
                  className="w-3.5 h-3.5 object-contain"
                />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#E6D5BE]">
                  {item.techNames ? item.techNames[i] : "Tech"}
                </span>
              </div>
            ))}
          </div>

          {/* Action Row */}
          <div className="pt-5 border-t border-[#F4EEE5]/15 flex items-center justify-between gap-4">
            <Link
              href={item.github || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#E6D5BE]/80 hover:text-[#C58F91] transition-colors"
            >
              <FaGithub size={15} />
              <span>Source</span>
            </Link>

            <Link
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#702C43] hover:bg-[#C58F91] text-[#F4EEE5] hover:text-[#352A28] font-mono text-xs font-medium uppercase tracking-[0.12em] chamfer-btn transition-colors duration-200"
            >
              <span>Live Platform</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="projects"
      className="w-full bg-[#352A28] text-[#F4EEE5] py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-b border-[#352A28]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Header + Stack/Grid Switcher */}
        <div className="mb-12 text-center px-4 flex flex-col items-center">
          <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl text-center tracking-tight leading-tight font-serif text-[#F4EEE5]">
            Project <span className="text-[#C58F91]">Vault</span>
          </h1>
          <p className="mt-3 text-base md:text-lg text-[#E6D5BE]/80 font-kaushan max-w-2xl mx-auto">
            A showcase of my recent work and technical experiments.
          </p>

          {/* Stack / Grid Toggle */}
          <div className="inline-flex items-center p-1 mt-7 bg-[#F4EEE5]/5 border border-[#F4EEE5]/20 rounded-sm">
            <button
              type="button"
              onClick={() => setViewMode("stack")}
              className={`inline-flex items-center gap-2 px-5 py-2 font-mono text-xs uppercase tracking-[0.12em] rounded-sm transition-colors ${viewMode === "stack"
                ? "bg-[#702C43] text-[#F4EEE5]"
                : "text-[#E6D5BE]/70 hover:text-[#F4EEE5]"
                }`}
            >
              <Layers size={14} />
              <span>Stack</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`inline-flex items-center gap-2 px-5 py-2 font-mono text-xs uppercase tracking-[0.12em] rounded-sm transition-colors ${viewMode === "grid"
                ? "bg-[#702C43] text-[#F4EEE5]"
                : "text-[#E6D5BE]/70 hover:text-[#F4EEE5]"
                }`}
            >
              <LayoutGrid size={14} />
              <span>Grid</span>
            </button>
          </div>
        </div>

        {/* Stack View vs Grid View */}
        <AnimatePresence mode="wait">
          {viewMode === "stack" ? (
            <motion.div
              key="stack"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Side Chevrons + Stacked Card */}
              <div className="relative w-full max-w-4xl flex items-center justify-center gap-2 sm:gap-5 md:gap-8">
                {/* Left Chevron */}
                <button
                  type="button"
                  onClick={handlePrev}
                  className="hidden sm:inline-flex shrink-0 p-3 md:p-4 border border-[#F4EEE5]/25 hover:border-[#702C43] hover:bg-[#702C43] text-[#F4EEE5] rounded-sm transition-colors"
                  aria-label="Previous project"
                >
                  <FaChevronLeft size={18} />
                </button>

                {/* Active Card */}
                <div className="w-full max-w-xl">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={projects[currentIndex].id}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <ProjectCard item={projects[currentIndex]} index={currentIndex} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Right Chevron */}
                <button
                  type="button"
                  onClick={handleNext}
                  className="hidden sm:inline-flex shrink-0 p-3 md:p-4 border border-[#F4EEE5]/25 hover:border-[#702C43] hover:bg-[#702C43] text-[#F4EEE5] rounded-sm transition-colors"
                  aria-label="Next project"
                >
                  <FaChevronRight size={18} />
                </button>
              </div>

              {/* Pagination Indicator Dots & View Full Archive */}
              <div className="mt-8 flex flex-col items-center gap-6">
                <div className="flex items-center gap-2.5" role="tablist" aria-label="Project slides">
                  {projects.map((p, idx) => {
                    const isActive = idx === currentIndex;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`View project ${idx + 1}: ${p.title}`}
                        className={`h-2 rounded-full transition-all duration-300 ${isActive
                          ? "w-8 bg-[#C58F91]"
                          : "w-2.5 bg-[#F4EEE5]/25 hover:bg-[#F4EEE5]/50"
                          }`}
                      />
                    );
                  })}
                </div>

                <a
                  href="https://github.com/Harsh-Pathak3601"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 border border-[#F4EEE5]/25 hover:border-[#702C43] bg-[#F4EEE5]/5 hover:bg-[#702C43] text-[#F4EEE5] font-sans text-sm font-medium rounded-full transition-all duration-200"
                >
                  <span>View Full Archive</span>
                  <ArrowUpRight size={15} className="text-[#C58F91]" />
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
            >
              {projects.map((item, index) => (
                <ProjectCard key={item.id} item={item} index={index} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default RecentProjects;
