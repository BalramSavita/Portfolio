"use client";

import { motion } from "framer-motion";
import { HiAcademicCap } from "react-icons/hi2";
import { MdWork } from "react-icons/md";
import Container from "./Container";
import SectionTitle from "./SectionTitle";

const education = [
  {
    degree: "Bachelor of Technology - Computer Science & Engineering",
    institution: "GLA University",
    location: "Mathura, Uttar Pradesh, India",
    duration: "2021 - 2025",
    icon: HiAcademicCap,
  },
  {
    degree: "Web Development Training",
    institution: "Internshala Trainings",
    location: "Online",
    duration: "2 Months",
    icon: MdWork,
  },
  {
    degree: "Intermediate (Class XII)",
    institution: "Gyandeep Shiksha Bharati",
    location: "Mathura, Uttar Pradesh, India",
    duration: "2019 - 2021",
    icon: HiAcademicCap,
  },
  {
    degree: "High School (Class X)",
    institution: "SBSK Public School",
    location: "Mathura, Uttar Pradesh, India",
    duration: "Until 2019",
    icon: HiAcademicCap,
  },
];

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <Container>
        <SectionTitle title="Education" subtitle="ACADEMIC BACKGROUND" />

        <div className="relative">
          <div className="absolute left-5 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-teal-500 via-teal-500/40 to-transparent hidden md:block" />

          <div className="space-y-4 md:space-y-6">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-4 md:gap-8"
              >
                <div className="hidden md:flex flex-col items-center shrink-0">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-teal-600/20 border border-teal-500/40 flex items-center justify-center z-10">
                    <edu.icon className="text-teal-400" size={18} />
                  </div>
                </div>

                <div className="glass-card p-4 sm:p-5 md:p-6 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <h3 className="text-sm sm:text-base md:text-lg font-bold text-white leading-snug">
                        {edu.degree}
                      </h3>
                      <p className="text-teal-400 font-medium text-xs sm:text-sm mt-1">
                        {edu.institution}
                      </p>
                      <p className="text-zinc-500 text-xs mt-0.5">
                        {edu.location}
                      </p>
                    </div>
                    <span className="text-zinc-400 text-xs sm:text-sm shrink-0 glass-card px-3 py-1 md:px-4 md:py-1.5 rounded-full self-start sm:self-auto">
                      {edu.duration}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
