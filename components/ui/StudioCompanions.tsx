"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

// Smooth cursor-tracking hook for subtle 3D depth look
function useSubtleCursorLook(strength = 8) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateY = useSpring(rawX, { stiffness: 45, damping: 18 });
  const rotateX = useSpring(rawY, { stiffness: 45, damping: 18 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      rawX.set(nx * strength);
      rawY.set(-ny * (strength * 0.5));
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [rawX, rawY, strength]);

  return { rotateX, rotateY };
}

export const OrigamiHeron = ({ className = "" }: { className?: string }) => {
  const [hovered, setHovered] = useState(false);
  const [headPose, setHeadPose] = useState({ rotate: 0, x: 0, y: 0 });
  const { rotateX, rotateY } = useSubtleCursorLook(8);

  // Unique Heron behavior: crisp bird-like head cocks, alert pauses, and gentle peck dips
  useEffect(() => {
    const poses = [
      { rotate: 0, x: 0, y: 0 },
      { rotate: 7.5, x: 2, y: 2 },   // curious forward dip
      { rotate: -4.5, x: -1, y: -1 }, // alert upright glance
      { rotate: 11, x: 3, y: 4 },    // sharp peck-check
      { rotate: 2, x: 0, y: 0 },     // poised neutral
    ];
    let timer: ReturnType<typeof setTimeout>;
    const nextMove = () => {
      const delay = 1900 + Math.random() * 2400;
      timer = setTimeout(() => {
        setHeadPose(poses[Math.floor(Math.random() * poses.length)]);
        nextMove();
      }, delay);
    };
    nextMove();
    return () => clearTimeout(timer);
  }, []);

  const triggerPeck = () => {
    setHeadPose({ rotate: 14, x: 4, y: 5 });
    setTimeout(() => setHeadPose({ rotate: -3, x: -1, y: -1 }), 280);
    setTimeout(() => setHeadPose({ rotate: 0, x: 0, y: 0 }), 650);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={triggerPeck}
      style={{ perspective: 900 }}
      className={`relative select-none cursor-pointer ${className}`}
      title="Origami Heron — click to peck"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-[#F4EEE5] border border-[#352A28]/30 shadow-[3px_3px_0px_0px_#702C43] rounded-sm font-mono text-[10px] text-[#702C43] whitespace-nowrap z-30"
          >
            clarity &amp; poise
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grounded Contact Shadow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[54%] h-2 bg-[#352A28]/18 blur-[3px] rounded-full pointer-events-none" />

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformOrigin: "bottom center",
          transformStyle: "preserve-3d",
        }}
        className="relative z-10 w-full"
      >
        {/* Layer 1: Planted Legs & Winged Body (subtle breathing only) */}
        <motion.img
          src="/companions/origami-heron.png"
          alt="Origami Heron"
          draggable={false}
          style={{
            transformOrigin: "50% 98%",
            clipPath: "polygon(0% 35%, 100% 35%, 100% 100%, 0% 100%)",
          }}
          animate={{ scaleY: [1, 1.012, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-auto object-contain drop-shadow-[0_8px_14px_rgba(53,42,40,0.14)]"
        />

        {/* Layer 2: Articulated Neck, Crest & Beak (pivots at neck base) */}
        <motion.img
          src="/companions/origami-heron.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          style={{
            transformOrigin: "58% 36%",
            clipPath: "polygon(0% 0%, 100% 0%, 100% 37%, 0% 37%)",
          }}
          animate={{
            rotate: hovered ? headPose.rotate + 4 : headPose.rotate,
            x: headPose.x,
            y: headPose.y,
          }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 14,
            mass: 0.7,
          }}
          className="absolute inset-0 w-full h-auto object-contain pointer-events-none"
        />
      </motion.div>
    </motion.div>
  );
};

export const OrigamiStag = ({ className = "" }: { className?: string }) => {
  const [hovered, setHovered] = useState(false);
  const [headPose, setHeadPose] = useState({ rotate: 0, x: 0, y: 0 });
  const { rotateX, rotateY } = useSubtleCursorLook(7);

  // Unique Stag behavior: dignified slow antler nods, proud head raises & gentle turns
  useEffect(() => {
    const poses = [
      { rotate: 0, x: 0, y: 0 },
      { rotate: -5.5, x: -2, y: 2 }, // proud bow / nod left
      { rotate: 3.5, x: 1, y: -2 },  // alert antler lift
      { rotate: -3, x: -1, y: 1 },   // calm gaze
      { rotate: 1.5, x: 0, y: -1 },  // subtle poise
    ];
    let timer: ReturnType<typeof setTimeout>;
    const nextMove = () => {
      const delay = 2200 + Math.random() * 2600;
      timer = setTimeout(() => {
        setHeadPose(poses[Math.floor(Math.random() * poses.length)]);
        nextMove();
      }, delay);
    };
    nextMove();
    return () => clearTimeout(timer);
  }, []);

  const triggerAntlerNod = () => {
    setHeadPose({ rotate: -9, x: -3, y: 3 });
    setTimeout(() => setHeadPose({ rotate: 3, x: 1, y: -2 }), 340);
    setTimeout(() => setHeadPose({ rotate: 0, x: 0, y: 0 }), 750);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={triggerAntlerNod}
      style={{ perspective: 900 }}
      className={`relative select-none cursor-pointer ${className}`}
      title="Origami Stag — click to nod"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-[#F4EEE5] border border-[#352A28]/30 shadow-[3px_3px_0px_0px_#702C43] rounded-sm font-mono text-[10px] text-[#702C43] whitespace-nowrap z-30"
          >
            resilient systems
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grounded Contact Shadow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[72%] h-2.5 bg-[#352A28]/18 blur-[4px] rounded-full pointer-events-none" />

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformOrigin: "bottom center",
          transformStyle: "preserve-3d",
        }}
        className="relative z-10 w-full"
      >
        {/* Layer 1: Seated Body & Legs (calm chest breathing) */}
        <motion.img
          src="/companions/origami-stag.png"
          alt="Origami Stag"
          draggable={false}
          style={{
            transformOrigin: "50% 98%",
            clipPath:
              "polygon(0% 52%, 44% 49%, 62% 33%, 100% 33%, 100% 100%, 0% 100%)",
          }}
          animate={{ scaleY: [1, 1.015, 1], scaleX: [1, 1.005, 1] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-auto object-contain drop-shadow-[0_8px_14px_rgba(53,42,40,0.14)]"
        />

        {/* Layer 2: Articulated Head, Ears & Antlers (pivots at shoulder/neck seam) */}
        <motion.img
          src="/companions/origami-stag.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          style={{
            transformOrigin: "40% 48%",
            clipPath:
              "polygon(0% 0%, 100% 0%, 100% 35%, 62% 35%, 44% 51%, 0% 54%)",
          }}
          animate={{
            rotate: hovered ? headPose.rotate - 3 : headPose.rotate,
            x: headPose.x,
            y: headPose.y,
          }}
          transition={{
            type: "spring",
            stiffness: 95,
            damping: 15,
            mass: 0.9,
          }}
          className="absolute inset-0 w-full h-auto object-contain pointer-events-none"
        />
      </motion.div>
    </motion.div>
  );
};

export const OrigamiButterfly = ({
  delay = 0,
  primaryColor = "#C58F91",
  secondaryColor = "#702C43",
}: {
  delay?: number;
  primaryColor?: string;
  secondaryColor?: string;
}) => {
  const [target, setTarget] = useState({ x: 0, y: 0, rotate: 0 });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const startTimer = setTimeout(() => {
      const glide = () => {
        setTarget({
          x: (Math.random() - 0.5) * 70,
          y: (Math.random() - 0.5) * 45,
          rotate: (Math.random() - 0.5) * 24,
        });
        timer = setTimeout(glide, 3400 + Math.random() * 2400);
      };
      glide();
    }, delay * 1000);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(timer);
    };
  }, [delay]);

  return (
    <motion.div
      animate={{
        x: target.x,
        y: target.y,
        rotate: target.rotate,
      }}
      transition={{
        duration: 3.4,
        ease: [0.45, 0, 0.55, 1],
      }}
      className="pointer-events-none select-none"
    >
      <motion.svg
        viewBox="0 0 48 48"
        className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-[1px_2px_0px_rgba(53,42,40,0.12)]"
        animate={{ scaleX: [1, 0.25, 1, 0.28, 1, 0.92, 1] }}
        transition={{
          duration: 1.8,
          times: [0, 0.14, 0.28, 0.42, 0.56, 0.78, 1],
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <polygon points="24,23 6,10 10,25" fill={primaryColor} />
        <polygon points="24,23 10,25 14,38" fill={secondaryColor} />
        <polygon points="24,23 6,10 18,22" fill="#E6D5BE" opacity="0.45" />

        <polygon points="24,23 42,10 38,25" fill={primaryColor} />
        <polygon points="24,23 38,25 34,38" fill={secondaryColor} />
        <polygon points="24,23 42,10 30,22" fill="#E6D5BE" opacity="0.45" />

        <line
          x1="24"
          y1="15"
          x2="24"
          y2="36"
          stroke="#352A28"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M24 15 Q20 9 16 10 M24 15 Q28 9 32 10"
          stroke="#352A28"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      </motion.svg>
    </motion.div>
  );
};
