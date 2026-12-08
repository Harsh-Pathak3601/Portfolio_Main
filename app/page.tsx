"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { navItems } from "@/data";
import { Navbar } from "@/components/ui/Navbar";
import { IntroLoader } from "@/components/ui/IntroLoader";
import { Analytics } from "@vercel/analytics/next";

const Hero = dynamic(() => import("@/components/Hero"), { ssr: true });
const Stats = dynamic(() => import("@/components/Stats"), { ssr: true });
const RecentProject = dynamic(() => import("@/components/RecentProject"), { ssr: true });
const ContactPage = dynamic(() => import("@/components/ContactPage"), { ssr: true });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: true });
const CustomCursor = dynamic(
  () => import("@/components/ui/CustomCursor").then((m) => m.CustomCursor),
  { ssr: false }
);

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="relative bg-[#F4EEE5] text-[#352A28] flex flex-col items-center w-full min-h-screen">
      <CustomCursor />

      <AnimatePresence mode="wait">
        {isLoading && (
          <IntroLoader key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="w-full flex flex-col bg-[#F4EEE5]">
          <Analytics />
          <Navbar navItems={navItems} />
          <Hero />
          <Stats />
          <RecentProject />
          <ContactPage />
          <Footer />
        </div>
      )}
    </main>
  );
};

export default Home;
