"use client";

import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

import type { CmsData } from "@/lib/cms-shared";

type EducationProps = {
  cms: CmsData;
};

export const Education = ({ cms }: EducationProps) => {
  const education = cms.customSections.find(
    (section) => section.enabled && section.id === "education"
  );

  if (!education) {
    return null;
  }

  return (
    <section id="education" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          Education
        </h2>

        <div className="relative mt-12">
          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-cyan-300 via-purple-400 to-transparent" />

          <motion.article
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            className="relative pl-16"
          >
            <motion.div
              className="absolute left-0 top-1 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-300 bg-[#050119] text-cyan-200 shadow-lg shadow-cyan-500/30"
              whileInView={{ scale: [0.8, 1.12, 1] }}
              viewport={{ once: true }}
            >
              <FaGraduationCap className="h-5 w-5" />
            </motion.div>

            <div className="rounded-lg border border-[#2A0E61] bg-[#030014aa] p-6">
              <p className="text-sm text-cyan-300">2027 · CGPA 9.03</p>
              <h3 className="mt-1 text-2xl font-semibold text-white">
                B. Tech in Computer Science Engineering
              </h3>
              <p className="mt-1 text-gray-400">
                Specialization in Cloud Computing and Automation
              </p>
              <p className="mt-4 text-gray-300">
                Vellore Institute of Technology
              </p>
              <p className="mt-4 text-sm leading-7 text-gray-300">
                {education.body}
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
