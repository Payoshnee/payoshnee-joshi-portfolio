"use client";

import { motion } from "framer-motion";
import { FaAward, FaBookOpen } from "react-icons/fa";

import type { CmsData } from "@/lib/cms-shared";

type PublicationsProps = {
  cms: CmsData;
};

export const Publications = ({ cms }: PublicationsProps) => {
  const publication = cms.customSections.find(
    (section) => section.enabled && section.id === "publications"
  );

  if (!publication) {
    return null;
  }

  return (
    <section id="publications" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          Publications & Achievements
        </h2>

        <motion.article
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          className="relative mt-12 overflow-hidden rounded-lg border border-[#2A0E61] bg-[#030014aa] p-6 shadow-lg shadow-purple-500/10"
        >
          <div className="absolute right-5 top-5 text-purple-300/20">
            <FaBookOpen className="h-20 w-20" />
          </div>

          <div className="relative">
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-200">
                <FaAward className="h-4 w-4" />
                Best Paper Presenter
              </span>
              <span className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-sm font-semibold text-cyan-200">
                Taylor & Francis
              </span>
              <span className="rounded-full border border-purple-300/30 bg-purple-400/10 px-3 py-1 text-sm font-semibold text-purple-200">
                ICDDA 2025
              </span>
            </div>

            <h3 className="mt-5 max-w-4xl text-2xl font-semibold text-white">
              Enhanced Apple Leaf Disease Classification Using EfficientNetB0
              with Green Channel Extraction and CLAHE-Based Preprocessing
            </h3>
            <p className="mt-4 text-gray-300">{publication.body}</p>
          </div>
        </motion.article>
      </div>
    </section>
  );
};
