"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const ringX = useSpring(rawX, { damping: 24, stiffness: 220, mass: 0.5 });
  const ringY = useSpring(rawY, { damping: 24, stiffness: 220, mass: 0.5 });

  const coreX = useSpring(rawX, { damping: 35, stiffness: 500 });
  const coreY = useSpring(rawY, { damping: 35, stiffness: 500 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setIsHovering(
        window.getComputedStyle(t).cursor === "pointer" ||
        ["a", "button"].includes(t.tagName.toLowerCase()) ||
        !!t.closest("a") ||
        !!t.closest("button")
      );
    };

    const onEnter = () => setIsVisible(true);
    const onLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseenter", onEnter);
    window.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none rounded-full border border-[#352A28]/60"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 10000,
          backgroundColor: isHovering ? "rgba(112, 44, 67, 0.1)" : "transparent",
        }}
        animate={{
          width: isHovering ? 40 : 26,
          height: isHovering ? 40 : 26,
          borderColor: isHovering ? "#702C43" : "rgba(53, 42, 40, 0.55)",
        }}
        transition={{ type: "spring", damping: 22, stiffness: 320 }}
      />

      <motion.div
        className="fixed top-0 left-0 pointer-events-none rounded-full bg-[#702C43]"
        style={{
          x: coreX,
          y: coreY,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 10001,
        }}
        animate={{
          width: isHovering ? 6 : 4,
          height: isHovering ? 6 : 4,
        }}
        transition={{ type: "spring", damping: 28, stiffness: 450 }}
      />
    </>
  );
};
