"use client";

import { motion } from "framer-motion";
import {
  SiJavascript, SiPython, SiHtml5, SiCss, SiReact,
  SiNodedotjs, SiNestjs, SiNextdotjs, SiBootstrap,
  SiPandas, SiNumpy, SiMysql, SiPostgresql,
  SiGit, SiChartdotjs, SiPostman, SiSwagger, SiTypescript,
  SiExpress, SiPrisma,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import {
  BsDatabase, BsBarChartLine, BsFiletypeXlsx,
  BsGraphUp, BsCodeSlash, BsBraces, BsDiagram3,
  BsStack, BsLightningCharge,
} from "react-icons/bs";
import { TbApi, TbStack2, TbChartBar } from "react-icons/tb";
import Container from "./Container";
import SectionTitle from "./SectionTitle";

const categories = [
  {
    title: "Languages",
    skills: [
      { name: "Java",        icon: FaJava,         color: "#f89820" },
      { name: "JavaScript",  icon: SiJavascript,   color: "#F7DF1E" },
      { name: "TypeScript",  icon: SiTypescript,   color: "#3178C6" },
      { name: "Python",      icon: SiPython,       color: "#3776AB" },
      { name: "SQL",         icon: BsDatabase,     color: "#00758F" },
      { name: "HTML5",       icon: SiHtml5,        color: "#E34F26" },
      { name: "CSS3",        icon: SiCss,          color: "#1572B6" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "React.js",    icon: SiReact,       color: "#61DAFB" },
      { name: "Next.js",     icon: SiNextdotjs,   color: "#ffffff" },
      { name: "Node.js",     icon: SiNodedotjs,   color: "#339933" },
      { name: "Express.js",  icon: SiExpress,     color: "#ffffff" },
      { name: "NestJS",      icon: SiNestjs,      color: "#E0234E" },
      { name: "Bootstrap",   icon: SiBootstrap,   color: "#7952B3" },
      { name: "Pandas",      icon: SiPandas,      color: "#130654" },
      { name: "NumPy",       icon: SiNumpy,       color: "#4DABCF" },
      { name: "Matplotlib",  icon: SiChartdotjs,  color: "#FF6384" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MySQL",          icon: SiMysql,      color: "#4479A1" },
      { name: "PostgreSQL",     icon: SiPostgresql, color: "#336791" },
      { name: "Prisma",         icon: SiPrisma,     color: "#2D3748" },
      { name: "Data Modeling",  icon: BsDiagram3,   color: "#60a5fa" },
    ],
  },
  {
    title: "Data & Analytics",
    skills: [
      { name: "Tableau",      icon: TbChartBar,       color: "#E97627" },
      { name: "Power BI",     icon: BsBarChartLine,   color: "#F2C811" },
      { name: "Excel",        icon: BsFiletypeXlsx,   color: "#217346" },
      { name: "Statistics",   icon: BsGraphUp,        color: "#a78bfa" },
      { name: "Data Warehouse", icon: BsDatabase,     color: "#38bdf8" },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git",          icon: SiGit,             color: "#F05032" },
      { name: "Postman",      icon: SiPostman,         color: "#FF6C37" },
      { name: "Swagger",      icon: SiSwagger,         color: "#85EA2D" },
      { name: "REST APIs",    icon: TbApi,             color: "#60a5fa" },
      { name: "Agile/Scrum",  icon: BsLightningCharge, color: "#fbbf24" },
      { name: "SDLC",         icon: BsStack,           color: "#34d399" },
      { name: "Tech Docs",    icon: BsCodeSlash,       color: "#c084fc" },
    ],
  },
  {
    title: "CS Fundamentals",
    skills: [
      { name: "DSA",          icon: BsCodeSlash,  color: "#f87171" },
      { name: "OOP",          icon: BsBraces,     color: "#fb923c" },
      { name: "System Design",icon: BsDiagram3,   color: "#38bdf8" },
      { name: "Full-Stack",   icon: TbStack2,     color: "#a3e635" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <Container>
        <SectionTitle title="Skills" subtitle="WHAT I USE" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: ci * 0.08 }}
              className="glass-card p-4 sm:p-5 md:p-6"
            >
              <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-widest mb-4">
                {cat.title}
              </h3>

              <div className="flex flex-wrap gap-2 sm:gap-2.5 md:gap-3">
                {cat.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: ci * 0.08 + si * 0.04 }}
                    whileHover={{ scale: 1.08 }}
                    className="flex items-center gap-1.5 md:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-white/5 border border-white/8 hover:border-white/20 transition-colors cursor-default"
                  >
                    <skill.icon size={18} style={{ color: skill.color }} />
                    <span className="text-sm text-zinc-300">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
