"use client";

import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";

const stats = [
  { value: "150+", label: "Products", note: "Curated selection" },
  { value: "24/7", label: "Support", note: "Always available" },
  { value: "2-Year", label: "Warranty", note: "Full coverage" },
  { value: "Free", label: "Shipping", note: "On orders over $50" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.04] bg-black"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-cyan/3 blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-violet/3 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] section-padding">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <AnimatedSection className="flex flex-col gap-8">
            <AnimatedItem>
              <EyebrowBadge>About // End Game</EyebrowBadge>
            </AnimatedItem>

            <AnimatedItem>
              <h2 className="font-sans text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
                Premium Electronics
                <br />
                <span className="gradient-text">for Every Setup</span>.
              </h2>
            </AnimatedItem>

            <AnimatedItem>
              <p className="max-w-[48ch] text-lg leading-relaxed text-zinc-400">
                End Game brings premium electronics and accessories into one
                refined store experience. From headsets and laptops to mice,
                keyboards, monitors, and complete setups, every product is
                selected for performance, reliability, and modern design.
              </p>
            </AnimatedItem>
          </AnimatedSection>

          <AnimatedSection className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <AnimatedItem key={stat.label}>
                <div className="glass-card p-6">
                  <span className="font-sans text-4xl font-bold tracking-tight text-white">
                    {stat.value}
                  </span>
                  <div className="mt-4">
                    <span className="text-xs uppercase tracking-[0.16em] text-cyan">
                      {stat.label}
                    </span>
                    <p className="mt-1 text-sm text-zinc-500">
                      {stat.note}
                    </p>
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}