"use client";

import React, { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type FormData = {
  name: string;
  email: string;
  message: string;
};

export const ContactPage = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      setSuccess(true);
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert(
        "Failed to send message. Please try again or email directly at pathakharsh3601@gmail.com"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#F4EEE5] text-[#352A28] py-14 sm:py-20 px-4 sm:px-6 lg:px-10 border-b border-[#352A28]/20"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-10 text-center px-4">
          <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl text-center tracking-tight leading-tight font-serif text-[#352A28]">
            Let&apos;s <span className="text-[#702C43]">Connect</span>
          </h1>

          <p className="mt-2.5 text-base md:text-lg text-[#352A28]/75 font-kaushan max-w-2xl mx-auto">
            Open to opportunities, collaborations, and meaningful conversations.
          </p>
        </div>

        {/* Architectural Print Correspondence Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 border border-[#352A28]/25 bg-[#F4EEE5] rounded-sm shadow-[6px_6px_0px_0px_#352A28] overflow-hidden">
          {/* Left Column: Direct Details */}
          <div className="md:col-span-5 bg-[#E6D5BE]/55 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-[#352A28]/20 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#702C43] font-semibold block mb-5">
                STUDIO COORDINATES
              </span>

              <div className="space-y-5">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B8755A] block mb-1">
                    Electronic Mail
                  </span>
                  <a
                    href="mailto:pathakharsh3601@gmail.com"
                    className="font-serif text-xl sm:text-2xl font-semibold text-[#352A28] hover:text-[#702C43] transition-colors break-words"
                  >
                    pathakharsh3601@gmail.com
                  </a>
                </div>

                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B8755A] block mb-1">
                    Telephone
                  </span>
                  <a
                    href="tel:+919867023601"
                    className="font-serif text-xl sm:text-2xl font-semibold text-[#352A28] hover:text-[#702C43] transition-colors tabular-nums"
                  >
                    +91 98670 23601
                  </a>
                </div>

                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B8755A] block mb-1">
                    Location
                  </span>
                  <p className="font-serif text-xl sm:text-2xl font-semibold text-[#352A28]">
                    Mumbai, Maharashtra, India
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#352A28]/15 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#352A28]/70">
              <span>Response Time</span>
              <span className="text-[#702C43] font-semibold">&lt; 24 Hours</span>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="md:col-span-7 p-6 sm:p-8 bg-[#F4EEE5]">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#352A28]/80 block mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full bg-[#E6D5BE]/30 border border-[#352A28]/25 focus:border-[#702C43] rounded-sm px-3.5 py-2.5 font-sans text-sm text-[#352A28] placeholder-[#352A28]/40 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#352A28]/80 block mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    required
                    className="w-full bg-[#E6D5BE]/30 border border-[#352A28]/25 focus:border-[#702C43] rounded-sm px-3.5 py-2.5 font-sans text-sm text-[#352A28] placeholder-[#352A28]/40 outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#352A28]/80 block mb-1.5">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  required
                  className="w-full bg-[#E6D5BE]/30 border border-[#352A28]/25 focus:border-[#702C43] rounded-sm px-3.5 py-2.5 font-sans text-sm text-[#352A28] placeholder-[#352A28]/40 outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3 bg-[#352A28] hover:bg-[#702C43] text-[#F4EEE5] font-mono text-xs font-medium uppercase tracking-[0.16em] chamfer-btn transition-colors duration-200 disabled:opacity-50"
              >
                <span>{loading ? "Sending..." : "Send Message"}</span>
                <Send size={14} />
              </button>

              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="p-3 bg-[#E6D5BE] border border-[#702C43] text-[#352A28] font-mono text-xs uppercase tracking-wider rounded-sm"
                  >
                    ✓ Message sent successfully!
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
