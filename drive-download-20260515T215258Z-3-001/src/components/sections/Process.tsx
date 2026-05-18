"use client";

import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";

const steps = [
  {
    number: "01",
    title: "Choose Your Gear",
    description:
      "Start with the products you need: headsets, laptops, mice, keyboards, monitors, and accessories.",
  },
  {
    number: "02",
    title: "Match Your Setup",
    description:
      "Combine products that work together visually, technically, and practically.",
  },
  {
    number: "03",
    title: "Upgrade the Details",
    description:
      "Add accessories, support tools, and setup essentials that improve comfort and organization.",
  },
  {
    number: "04",
    title: "Complete with Confidence",
    description:
      "Enjoy reliable products, clear warranty support, and a smoother buying experience.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative border-t border-white/[0.04] bg-black"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-violet/3 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] section-padding">
        <div className="mb-16 lg:mb-20">
          <AnimatedSection>
            <AnimatedItem>
              <EyebrowBadge>Process // Build Your Setup</EyebrowBadge>
            </AnimatedItem>
            <AnimatedItem>
              <h2 className="mt-6 max-w-[20ch] font-sans text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
                Build Your
                <br />
                <span className="gradient-text">Complete Setup</span>.
              </h2>
            </AnimatedItem>
            <AnimatedItem>
              <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-zinc-400">
                From essential devices to refined accessories, End Game helps you
                choose the right products for a complete modern setup.
              </p>
            </AnimatedItem>
          </AnimatedSection>
        </div>

        <div className="relative">
          <div className="absolute left-[19px] top-8 bottom-8 w-px bg-gradient-to-b from-cyan via-cyan/30 to-transparent md:left-1/2" />

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
            {steps.map((step, i) => (
              <AnimatedItem
                key={step.number}
                className={`relative ${
                  i % 2 === 0 ? "lg:pr-12 lg:text-right" : "lg:pl-12 lg:col-start-2"
                }`}
              >
                <div
                  className={`relative flex flex-col gap-2 ${
                    i % 2 === 0 ? "lg:items-end" : "lg:items-start"
                  }`}
                >
                  <div className="glass inline-flex items-center gap-3 px-4 py-2 w-fit">
                    <span className="text-xs uppercase tracking-[0.2em] text-cyan">
                      Step
                    </span>
                    <span className="font-sans text-lg font-bold text-white">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-3 font-sans text-2xl font-semibold leading-tight tracking-tight text-white">
                    {step.title}
                  </h3>

                  <p className="max-w-[32ch] text-base leading-relaxed text-zinc-400">
                    {step.description}
                  </p>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}