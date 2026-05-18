"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CaretDown, CaretUp } from "@phosphor-icons/react";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";

const faqs = [
  {
    question: "What products does End Game offer?",
    answer:
      "End Game offers premium electronics and accessories, including headsets, laptops, mice, keyboards, monitors, controllers, accessories, and complete setup essentials.",
  },
  {
    question: "Do the products include warranty?",
    answer:
      "Yes. Selected products include warranty coverage, and warranty details are clearly shown before purchase.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Shipping time depends on the destination and selected shipping method. Standard orders are prepared quickly and tracking details are provided when available.",
  },
  {
    question: "Can I return or exchange a product?",
    answer:
      "Yes. Products can be returned or exchanged according to the return policy, as long as they meet the required condition and time window.",
  },
  {
    question: "How do I choose the right setup?",
    answer:
      "Start with the main devices you need, then add accessories that match your workspace, performance needs, and comfort preferences.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative border-t border-white/[0.04] bg-black"
    >
      <div className="mx-auto max-w-[1200px] section-padding">
        <div className="mb-16 lg:mb-20">
          <AnimatedSection>
            <AnimatedItem>
              <EyebrowBadge>FAQ // Common Questions</EyebrowBadge>
            </AnimatedItem>
            <AnimatedItem>
              <h2 className="mt-6 max-w-[16ch] font-sans text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
                Questions
                <span className="gradient-text"> answered</span>.
              </h2>
            </AnimatedItem>
          </AnimatedSection>
        </div>

        <AnimatedSection className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <AnimatedItem key={faq.question}>
              <div className="group overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] transition-all duration-300 hover:border-white/[0.1]">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="flex w-full items-center justify-between p-6 text-left md:p-8"
                >
                  <span className="font-sans text-lg font-medium tracking-tight text-white md:text-xl">
                    {faq.question}
                  </span>
                  <span className="ml-4 flex shrink-0 items-center justify-center">
                    {openIndex === i ? (
                      <CaretUp
                        size={20}
                        weight="bold"
                        className="text-cyan transition-transform duration-300"
                      />
                    ) : (
                      <CaretDown
                        size={20}
                        weight="bold"
                        className="text-zinc-500 transition-transform duration-300 group-hover:text-cyan"
                      />
                    )}
                  </span>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 md:px-8 md:pb-8">
                        <div className="h-px w-full bg-white/[0.06]" />
                        <p className="mt-6 max-w-[72ch] text-base leading-relaxed text-zinc-400">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}