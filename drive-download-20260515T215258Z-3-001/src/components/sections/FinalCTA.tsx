"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.04] bg-black">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(34,211,238,0.08)_0%,_transparent_70%)]" />
        <div className="absolute top-0 left-1/4 h-[400px] w-[400px] rounded-full bg-cyan/5 blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-violet/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] section-padding">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <EyebrowBadge>End Game // Complete Your Setup</EyebrowBadge>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-8 max-w-[24ch] font-sans text-5xl font-semibold leading-[1.1] tracking-tight text-white md:text-7xl lg:text-8xl"
          >
            Build your setup
            <br />
            <span className="gradient-text">with confidence</span>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-[48ch] text-lg leading-relaxed text-zinc-400 md:text-xl"
          >
            Explore premium electronics, accessories, and setup essentials
            selected for performance, precision, and reliability.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#features"
              className="group inline-flex items-center gap-3 rounded-full bg-cyan px-8 py-4 text-sm font-medium text-black transition-all duration-300 hover:bg-cyan/90 hover:shadow-[0_0_40px_-10px_rgba(34,211,238,0.4)]"
            >
              Shop Products
              <ArrowRight
                size={18}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#process"
              className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/[0.06]"
            >
              Explore Setups
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 flex items-center gap-6 text-zinc-600"
          >
            <span className="h-px w-12 bg-white/[0.1]" />
            <span className="text-xs uppercase tracking-[0.2em]">
              End Game Store
            </span>
            <span className="h-px w-12 bg-white/[0.1]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}