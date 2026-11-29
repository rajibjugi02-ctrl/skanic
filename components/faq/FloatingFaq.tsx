"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageCircleQuestion, X } from "lucide-react";
import { SCHOOL_FAQS } from "@/data/school-info";

export function FloatingFaq() {
  const [isOpen, setIsOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Backdrop & Slide-Up / Floating FAQ Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-slate-900/35 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.section
              role="dialog"
              aria-label="Pertanyaan Umum SMKN 1 Ciomas"
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 28, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="fixed inset-x-3 bottom-3 z-50 flex max-h-[80vh] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20 sm:inset-x-auto sm:bottom-24 sm:right-6 sm:w-[420px]"
            >
              {/* Panel Header */}
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                    <MessageCircleQuestion className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-heading text-sm font-bold text-slate-900 sm:text-base">
                      Tanya Jawab (FAQ)
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Informasi umum SKANIC Open House 2027
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Tutup panel FAQ"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Accordion List */}
              <div className="flex-1 divide-y divide-slate-100 overflow-y-auto px-5 py-2">
                {SCHOOL_FAQS.map((faq, idx) => {
                  const expanded = openIndex === idx;
                  return (
                    <div key={faq.question} className="py-3">
                      <button
                        type="button"
                        onClick={() => setOpenIndex(expanded ? null : idx)}
                        className="flex w-full items-start justify-between gap-3 text-left"
                        aria-expanded={expanded}
                      >
                        <span className="text-xs font-semibold leading-snug text-slate-900 sm:text-sm">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                            expanded ? "rotate-180 text-[#1D4ED8]" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <p className="pt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.section>
          </>
        )}
      </AnimatePresence>

      {/* Floating Circular FAQ Button */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5">
        <span className="hidden rounded-full border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-md sm:inline-block">
          Pusat Bantuan
        </span>
        <motion.button
          type="button"
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-[#2563EB] text-white shadow-xl shadow-blue-950/20 transition-colors hover:bg-[#1D4ED8] focus:outline-none focus:ring-4 focus:ring-blue-500/30"
          aria-label="Buka Tanya Jawab (FAQ)"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <MessageCircleQuestion className="h-6 w-6" />
          )}
        </motion.button>
      </div>
    </>
  );
}
