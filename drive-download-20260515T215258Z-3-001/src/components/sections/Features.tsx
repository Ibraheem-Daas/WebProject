"use client";

import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";

const products = [
  {
    icon: "01",
    title: "Headsets",
    description:
      "Immersive audio built for focus, clarity, and comfort.",
  },
  {
    icon: "02",
    title: "Laptops",
    description:
      "Portable performance for work, entertainment, and demanding setups.",
  },
  {
    icon: "03",
    title: "Mice",
    description:
      "Precision control with refined ergonomics and fast response.",
  },
  {
    icon: "04",
    title: "Keyboards",
    description:
      "Clean mechanical input designed for accuracy and durability.",
  },
  {
    icon: "05",
    title: "Monitors",
    description:
      "Sharp visuals, smooth motion, and modern display quality.",
  },
  {
    icon: "06",
    title: "Accessories",
    description:
      "Essential add-ons for a complete and organized setup.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="relative border-t border-white/[0.04] bg-black"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-cyan/2 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] section-padding">
        <div className="mb-16 lg:mb-20">
          <AnimatedSection>
            <AnimatedItem>
              <EyebrowBadge>Collection // Products</EyebrowBadge>
            </AnimatedItem>
            <AnimatedItem>
              <h2 className="mt-6 max-w-[24ch] font-sans text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
                Explore the
                <br />
                <span className="gradient-text">End Game Collection</span>.
              </h2>
            </AnimatedItem>
            <AnimatedItem>
              <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-zinc-400">
                A refined selection of electronics, accessories, and complete
                setup essentials built for performance, precision, and reliability.
              </p>
            </AnimatedItem>
          </AnimatedSection>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {products.map((product) => (
            <AnimatedItem key={product.title}>
              <div className="glass-card group p-8 h-full hover:border-cyan/20 transition-all duration-300">
                <span className="text-xs uppercase tracking-[0.2em] text-cyan">
                  {product.icon}
                </span>

                <h3 className="mt-5 font-sans text-xl font-semibold leading-tight tracking-tight text-white">
                  {product.title}
                </h3>

                <p className="mt-3 max-w-[28ch] text-sm leading-relaxed text-zinc-400">
                  {product.description}
                </p>

                <div className="mt-6">
                  <span className="text-xs text-cyan/60 uppercase tracking-[0.1em] group-hover:text-cyan transition-colors">
                    Explore &rarr;
                  </span>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </section>
  );
}