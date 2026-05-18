"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/sections/Footer";
import { ArrowRight, X } from "@phosphor-icons/react";

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  specs: string[];
}

const products: Product[] = [
  {
    id: "1",
    name: "Phantom H1",
    category: "Headsets",
    description: "Immersive audio with premium drivers and all-day comfort.",
    price: "$149",
    specs: ["Spatial Audio", "40mm Drivers", "Comfort Fit"],
  },
  {
    id: "2",
    name: "Titan X17",
    category: "Laptops",
    description: "Portable performance for demanding work and setups.",
    price: "$1299",
    specs: ["17-inch Pro Display", "High Performance", "All-day Battery"],
  },
  {
    id: "3",
    name: "Pulse M9",
    category: "Mice",
    description: "Precision control with refined ergonomics.",
    price: "$59",
    specs: ["26K DPI", "Ergonomic Shape", "Fast Response"],
  },
  {
    id: "4",
    name: "Blade K75",
    category: "Keyboards",
    description: "Clean mechanical input for accuracy and durability.",
    price: "$89",
    specs: ["Mechanical Switches", "RGB Backlight", "Aluminum Frame"],
  },
  {
    id: "5",
    name: "Vision 27",
    category: "Monitors",
    description: "Sharp visuals and smooth motion for any setup.",
    price: "$349",
    specs: ["144Hz Refresh", "QHD Resolution", "1ms Latency"],
  },
  {
    id: "6",
    name: "Core Controller",
    category: "Controllers",
    description: "Responsive control for extended sessions.",
    price: "$79",
    specs: ["Low Latency", "Ergonomic Grip", "Haptic Feedback"],
  },
  {
    id: "7",
    name: "Charge Hub X6",
    category: "Accessories",
    description: "Organized charging for all your devices.",
    price: "$39",
    specs: ["6 Ports", "Fast Charging", "Compact Design"],
  },
  {
    id: "8",
    name: "Stealth Pad XL",
    category: "Accessories",
    description: "Extended surface for precision and comfort.",
    price: "$29",
    specs: ["Extended Size", "Smooth Surface", "Non-slip Base"],
  },
];

const categories = [
  "All",
  "Headsets",
  "Laptops",
  "Mice",
  "Keyboards",
  "Monitors",
  "Controllers",
  "Accessories",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const heroVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function StorePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isMounted, setIsMounted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    setIsMounted(true);
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  useEffect(() => {
    if (!selectedProduct) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [selectedProduct, closeModal]);

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const animationDisabled = prefersReducedMotion || !isMounted;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black pt-20">
        <section className="relative overflow-hidden border-b border-white/[0.04]">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan/3 blur-[120px]" />
            <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full bg-violet/3 blur-[100px]" />
          </div>

          <div className="relative mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
            <motion.div
              variants={heroVariants}
              initial={false}
              animate={animationDisabled ? "visible" : "visible"}
              className="text-center"
            >
              <motion.div
                variants={heroItemVariants}
                initial={false}
                animate={animationDisabled ? "visible" : "visible"}
              >
                <EyebrowBadge>End Game // Store</EyebrowBadge>
              </motion.div>
              <motion.h1
                variants={heroItemVariants}
                initial={false}
                animate={animationDisabled ? "visible" : "visible"}
                className="mt-6 font-sans text-5xl font-semibold leading-[1.1] tracking-tight text-white md:text-6xl lg:text-7xl"
              >
                Shop <span className="gradient-text">End Game</span>
              </motion.h1>
              <motion.p
                variants={heroItemVariants}
                initial={false}
                animate={animationDisabled ? "visible" : "visible"}
                className="mx-auto mt-6 max-w-[56ch] text-lg leading-relaxed text-zinc-400"
              >
                Premium electronics, accessories, and complete setup essentials
                selected for performance, precision, and reliability.
              </motion.p>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-6 py-8 md:px-10">
          <motion.div
            variants={containerVariants}
            initial={false}
            animate="visible"
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                variants={itemVariants}
                onClick={() => setActiveCategory(category)}
                whileHover={animationDisabled ? {} : { scale: 1.02 }}
                whileTap={animationDisabled ? {} : { scale: 0.98 }}
                className={`relative rounded-full border px-5 py-2.5 min-h-[44px] text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                  activeCategory === category
                    ? "border-cyan/50 bg-cyan/10 text-cyan shadow-[0_0_20px_-8px_rgba(34,211,238,0.3)]"
                    : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/[0.15] hover:text-white"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </section>

        <section className="mx-auto max-w-[1200px] px-6 pb-16 md:px-10">
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  whileHover={animationDisabled ? {} : { y: -4, transition: { duration: 0.2 } }}
                  className="glass-card group flex flex-col p-5 transition-all duration-300 hover:border-cyan/20 hover:shadow-[0_0_30px_-8px_rgba(34,211,238,0.15)]"
                >
                  <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    {/* Category-specific abstract visual */}
                    {product.category === "Headsets" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative">
                          <div className="h-14 w-14 rounded-full border-2 border-cyan/30" />
                          <div className="absolute -left-3 top-1 h-8 w-5 rounded-l-full border-l-2 border-t-2 border-cyan/20" />
                          <div className="absolute -right-3 top-1 h-8 w-5 rounded-r-full border-r-2 border-t-2 border-cyan/20" />
                          <div className="absolute inset-x-0 bottom-1 h-1 rounded-full bg-cyan/20" />
                        </div>
                      </div>
                    )}
                    {product.category === "Laptops" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative h-10 w-14 rounded-sm border border-zinc-600/50 bg-zinc-800/30">
                          <div className="absolute inset-x-2 top-1 h-1 rounded-sm bg-zinc-600/40" />
                          <div className="absolute inset-x-0 bottom-0 h-3 rounded-b-sm bg-zinc-700/50" />
                          <div className="absolute -bottom-1 inset-x-4 h-1 rounded-b-full bg-zinc-500/40" />
                        </div>
                      </div>
                    )}
                    {product.category === "Mice" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative">
                          <div className="h-8 w-5 rounded-l-full rounded-r-[30%] border border-cyan/40 bg-cyan/5" />
                          <div className="absolute bottom-0 left-1/2 h-2 w-3 -translate-x-1/2 rounded-b-sm bg-zinc-700/60" />
                          <div className="absolute top-2 right-1 h-1.5 w-1.5 rounded-full bg-cyan/30" />
                        </div>
                      </div>
                    )}
                    {product.category === "Keyboards" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="grid grid-cols-6 gap-0.5 p-2">
                          {Array.from({ length: 18 }).map((_, i) => (
                            <div
                              key={i}
                              className={`h-2 w-2 rounded-sm ${i % 7 === 0 ? "col-span-2 bg-cyan/20" : "bg-zinc-600/30"}`}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                    {product.category === "Monitors" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative h-9 w-14 rounded-sm border border-zinc-500/40 bg-zinc-900/50">
                          <div className="absolute inset-x-0 bottom-0 h-1 rounded-b-sm bg-zinc-600/50" />
                          <div className="absolute inset-2 flex items-center justify-center">
                            <div className="h-1 w-full rounded-sm bg-gradient-to-r from-cyan/30 via-cyan/10 to-cyan/30" />
                          </div>
                        </div>
                      </div>
                    )}
                    {product.category === "Controllers" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative h-8 w-12 rounded-full border border-zinc-500/40 bg-zinc-800/20">
                          <div className="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border border-zinc-500/40" />
                          <div className="absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border border-zinc-500/40" />
                          <div className="absolute bottom-1 left-1/2 h-1.5 w-1 -translate-x-1/2 rounded-sm bg-zinc-600/50" />
                          <div className="absolute top-1 right-3 h-1.5 w-1.5 rounded-sm bg-zinc-600/40" />
                        </div>
                      </div>
                    )}
                    {product.category === "Accessories" && product.name === "Charge Hub X6" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative h-10 w-10 rounded-lg border border-zinc-600/40 bg-zinc-800/20">
                          <div className="absolute left-1.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-sm bg-cyan/30" />
                          <div className="absolute right-1.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-sm bg-cyan/30" />
                          <div className="absolute bottom-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-sm bg-cyan/30" />
                          <div className="absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-sm bg-cyan/30" />
                          <div className="absolute left-1.5 top-1.5 h-1.5 w-1.5 rounded-sm bg-cyan/20" />
                          <div className="absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rounded-sm bg-cyan/20" />
                        </div>
                      </div>
                    )}
                    {product.category === "Accessories" && product.name === "Stealth Pad XL" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative h-8 w-12 rounded border border-zinc-600/30 bg-zinc-800/10">
                          <div className="absolute inset-1 flex items-center justify-center">
                            <div className="h-1 w-full rounded-sm bg-gradient-to-r from-transparent via-zinc-500/20 to-transparent" />
                          </div>
                          <div className="absolute inset-x-0 top-1 h-px bg-zinc-700/30" />
                        </div>
                      </div>
                    )}
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.2em] text-cyan/70">
                    {product.category}
                  </span>

                  <h3 className="mt-1.5 font-sans text-lg font-semibold leading-tight tracking-tight text-white">
                    {product.name}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                    {product.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {product.specs.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full bg-white/[0.03] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.1em] text-zinc-400"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-sans text-2xl font-bold tracking-tight text-white">
                      {product.price}
                    </span>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <motion.button
                      whileHover={animationDisabled ? {} : { scale: 1.02 }}
                      whileTap={animationDisabled ? {} : { scale: 0.98 }}
                      onClick={() => setSelectedProduct(product)}
                      className="flex-1 rounded-full border border-cyan/30 bg-cyan/10 px-2 py-2.5 min-h-[44px] text-xs font-medium text-cyan transition-all duration-300 hover:bg-cyan/20 hover:shadow-[0_0_15px_-5px_rgba(34,211,238,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    >
                      View Product
                    </motion.button>
                    <motion.button
                      whileHover={animationDisabled ? {} : { scale: 1.02 }}
                      whileTap={animationDisabled ? {} : { scale: 0.98 }}
                      className="flex-1 rounded-full border border-white/[0.08] bg-white/[0.02] px-2 py-2.5 min-h-[44px] text-xs font-medium text-zinc-500 transition-all duration-300 hover:border-white/[0.15] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    >
                      Coming Soon
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.02] border border-white/[0.06]">
                <div className="h-6 w-6 rounded-full bg-zinc-700" />
              </div>
              <p className="text-zinc-500">No products found in this category.</p>
            </motion.div>
          )}
        </section>

        <section className="relative overflow-hidden border-t border-white/[0.04] bg-black">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(34,211,238,0.06)_0%,_transparent_70%)]" />
          </div>

          <div className="relative mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center text-center"
            >
              <h2 className="font-sans text-3xl font-semibold leading-[1.1] tracking-tight text-white md:text-4xl">
                Build your <span className="gradient-text">complete setup</span>.
              </h2>
              <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-zinc-400">
                Explore products designed to work together across your workspace
                and performance needs.
              </p>
              <motion.div
                whileHover={animationDisabled ? {} : { scale: 1.02 }}
                whileTap={animationDisabled ? {} : { scale: 0.98 }}
              >
                <Link
                  href="/"
                  className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 min-h-[44px] text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Back to Home
                  <ArrowRight size={16} weight="bold" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <AnimatePresence>
        {selectedProduct && isMounted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Product details for ${selectedProduct.name}`}
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={closeModal}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-lg max-h-[85dvh] overflow-y-auto rounded-2xl border border-white/[0.08] bg-black/90 p-6 shadow-[0_0_60px_-15px_rgba(34,211,238,0.2)] backdrop-blur-xl scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent md:p-8"
            >
              <button
                onClick={closeModal}
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-black/60 text-zinc-400 backdrop-blur-md transition-all duration-200 hover:border-white/[0.15] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                aria-label="Close modal"
              >
                <X size={18} weight="bold" />
              </button>

              <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent" />
                {selectedProduct.category === "Headsets" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="h-16 w-16 rounded-full border-2 border-cyan/30" />
                      <div className="absolute -left-4 top-2 h-10 w-6 rounded-l-full border-l-2 border-t-2 border-cyan/20" />
                      <div className="absolute -right-4 top-2 h-10 w-6 rounded-r-full border-r-2 border-t-2 border-cyan/20" />
                      <div className="absolute inset-x-0 bottom-2 h-1.5 rounded-full bg-cyan/20" />
                    </div>
                  </div>
                )}
                {selectedProduct.category === "Laptops" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative h-14 w-20 rounded-sm border border-zinc-600/50 bg-zinc-800/30">
                      <div className="absolute inset-x-3 top-2 h-1.5 rounded-sm bg-zinc-600/40" />
                      <div className="absolute inset-x-0 bottom-0 h-4 rounded-b-sm bg-zinc-700/50" />
                      <div className="absolute -bottom-2 inset-x-6 h-1.5 rounded-b-full bg-zinc-500/40" />
                    </div>
                  </div>
                )}
                {selectedProduct.category === "Mice" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="h-10 w-6 rounded-l-full rounded-r-[30%] border border-cyan/40 bg-cyan/5" />
                      <div className="absolute bottom-0 left-1/2 h-3 w-4 -translate-x-1/2 rounded-b-sm bg-zinc-700/60" />
                      <div className="absolute top-3 right-2 h-2 w-2 rounded-full bg-cyan/30" />
                    </div>
                  </div>
                )}
                {selectedProduct.category === "Keyboards" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="grid grid-cols-8 gap-1 p-3">
                      {Array.from({ length: 32 }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-2.5 w-2.5 rounded-sm ${[0, 8, 16, 24].includes(i) ? "col-span-2 bg-cyan/20" : "bg-zinc-600/30"}`}
                        />
                      ))}
                    </div>
                  </div>
                )}
                {selectedProduct.category === "Monitors" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative h-12 w-20 rounded-sm border border-zinc-500/40 bg-zinc-900/50">
                      <div className="absolute inset-x-0 bottom-0 h-1.5 rounded-b-sm bg-zinc-600/50" />
                      <div className="absolute inset-3 flex items-center justify-center">
                        <div className="h-1.5 w-full rounded-sm bg-gradient-to-r from-cyan/30 via-cyan/10 to-cyan/30" />
                      </div>
                    </div>
                  </div>
                )}
                {selectedProduct.category === "Controllers" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative h-12 w-16 rounded-full border border-zinc-500/40 bg-zinc-800/20">
                      <div className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-zinc-500/40" />
                      <div className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-zinc-500/40" />
                      <div className="absolute bottom-2 left-1/2 h-2 w-2 -translate-x-1/2 rounded-sm bg-zinc-600/50" />
                      <div className="absolute top-2 right-4 h-2 w-2 rounded-sm bg-zinc-600/40" />
                    </div>
                  </div>
                )}
                {selectedProduct.category === "Accessories" && selectedProduct.name === "Charge Hub X6" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative h-14 w-14 rounded-lg border border-zinc-600/40 bg-zinc-800/20">
                      <div className="absolute left-2 top-1/2 h-2 w-2 -translate-y-1/2 rounded-sm bg-cyan/30" />
                      <div className="absolute right-2 top-1/2 h-2 w-2 -translate-y-1/2 rounded-sm bg-cyan/30" />
                      <div className="absolute bottom-2 left-1/2 h-2 w-2 -translate-x-1/2 rounded-sm bg-cyan/30" />
                      <div className="absolute left-1/2 top-2 h-2 w-2 -translate-x-1/2 rounded-sm bg-cyan/30" />
                      <div className="absolute left-2 top-2 h-2 w-2 rounded-sm bg-cyan/20" />
                      <div className="absolute right-2 bottom-2 h-2 w-2 rounded-sm bg-cyan/20" />
                    </div>
                  </div>
                )}
                {selectedProduct.category === "Accessories" && selectedProduct.name === "Stealth Pad XL" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative h-12 w-20 rounded border border-zinc-600/30 bg-zinc-800/10">
                      <div className="absolute inset-2 flex items-center justify-center">
                        <div className="h-1.5 w-full rounded-sm bg-gradient-to-r from-transparent via-zinc-500/20 to-transparent" />
                      </div>
                      <div className="absolute inset-x-0 top-2 h-px bg-zinc-700/30" />
                    </div>
                  </div>
                )}
              </div>

              <span className="text-[10px] uppercase tracking-[0.2em] text-cyan/70">
                {selectedProduct.category}
              </span>

              <h2 className="mt-1.5 font-sans text-2xl font-semibold leading-tight tracking-tight text-white">
                {selectedProduct.name}
              </h2>

              <p className="mt-3 text-base leading-relaxed text-zinc-400">
                {selectedProduct.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {selectedProduct.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-full bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-[0.1em] text-zinc-400"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                <span className="font-sans text-3xl font-bold tracking-tight text-white">
                  {selectedProduct.price}
                </span>
              </div>

              <div className="mt-6 flex gap-3">
                <button className="flex-1 rounded-full border border-cyan/30 bg-cyan/10 px-5 py-3 min-h-[44px] text-sm font-medium text-cyan transition-all duration-300 hover:bg-cyan/20 hover:shadow-[0_0_20px_-5px_rgba(34,211,238,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black">
                  Coming Soon
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}