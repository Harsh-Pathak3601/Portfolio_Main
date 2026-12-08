"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaLocationArrow, FaFilePdf } from "react-icons/fa6";
import Typewriter from "typewriter-effect";
import MagicButton from "./ui/MagicButton";
import { OrigamiHeron, OrigamiStag, OrigamiButterfly } from "./ui/StudioCompanions";

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full bg-[#F4EEE5] text-[#352A28] border-b border-[#352A28]/20 overflow-hidden"
    >
      <div className="absolute inset-0 architectural-grid pointer-events-none" />

      {/* Subtle Architectural Corner Registration Marks */}
      <div className="hidden md:block absolute top-6 left-6 w-4 h-4 border-t border-l border-[#352A28]/25 pointer-events-none" />
      <div className="hidden md:block absolute top-6 right-6 w-4 h-4 border-t border-r border-[#352A28]/25 pointer-events-none" />
      {/* Animated Origami Butterflies */}
      <div className="absolute top-6 left-4 sm:top-12 sm:left-[8%] z-20">
        <OrigamiButterfly delay={0} primaryColor="#C58F91" secondaryColor="#702C43" />
      </div>
      <div className="absolute top-8 right-4 sm:top-14 sm:right-[10%] z-20">
        <OrigamiButterfly delay={1.6} primaryColor="#B8755A" secondaryColor="#702C43" />
      </div>
      <div className="hidden lg:block absolute bottom-28 left-[44%] z-20">
        <OrigamiButterfly delay={3.1} primaryColor="#C58F91" secondaryColor="#B8755A" />
      </div>

      {/* Bottom-left Origami Heron Companion */}
      <div className="absolute bottom-1 left-2 sm:left-6 xl:left-10 w-24 sm:w-32 md:w-36 lg:w-44 z-20">
        <OrigamiHeron />
      </div>

      {/* Bottom-right Origami Stag Companion */}
      <div className="absolute bottom-1 right-2 sm:right-6 xl:right-10 w-28 sm:w-36 md:w-40 lg:w-48 z-30">
        <OrigamiStag />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-36 sm:pt-20 sm:pb-40 md:pb-28 lg:pt-24 lg:pb-28 relative z-10">
        <div className="flex min-h-[70vh] flex-col md:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Column: Centered Copy & MagicButtons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 w-full flex justify-center"
          >
            <div className="max-w-xl w-full flex flex-col items-center text-center">
              <h1 className="font-sans font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.12] tracking-tight text-[#352A28] mb-5">
                Building Creativity
                <br />
                with Scalable
                <br />
                <span className="text-[#702C43]">Technology</span>
              </h1>

              <h2 className="mt-1 min-h-[32px] text-base sm:text-xl font-kaushan flex flex-wrap items-center justify-center mb-4">
                <span>Hi👋, I&apos;m Harsh — A</span>
                <span className="text-[#702C43] font-bold pl-2">
                  <Typewriter
                    options={{
                      strings: [
                        "Backend Developer",
                        "Problem Solver",
                        "Curious Learner",
                      ],
                      autoStart: true,
                      loop: true,
                      delay: 70,
                      deleteSpeed: 40,
                    }}
                  />
                </span>
              </h2>

              <p className="text-center text-[#352A28]/80 text-sm sm:text-base md:text-lg font-serif mb-8 max-w-lg leading-relaxed">
                Building scalable, high-performance web applications with clean
                backend logic and intuitive UIs.
              </p>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <a href="#projects" className="flex justify-center">
                  <MagicButton
                    title="Show my work"
                    icon={<FaLocationArrow size={13} />}
                    position="right"
                  />
                </a>

                <a
                  href="/Harsh_Pathak_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-center"
                >
                  <MagicButton
                    title="View Resume"
                    icon={<FaFilePdf size={15} className="text-[#C58F91]" />}
                    position="left"
                    otherClasses="!bg-[#F4EEE5] !text-[#352A28] hover:!bg-[#E6D5BE]"
                  />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Framed Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 w-full flex justify-center md:justify-end md:pr-10 lg:pr-16"
          >
            <div className="relative w-[280px] sm:w-[340px] md:w-[360px]">
              {/* Background Champagne Architectural Plate */}
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-3/4 h-3/4 bg-[#E6D5BE] border border-[#352A28]/20 rounded-sm -z-10" />

              {/* Framed Portrait */}
              <div className="relative border border-[#352A28]/25 bg-[#F4EEE5] p-2.5 sm:p-3 rounded-sm shadow-[6px_6px_0px_0px_#702C43]">
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#352A28]/15 bg-[#E6D5BE]">
                  <img
                    src="/harsh.jpeg"
                    alt="Harsh"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
