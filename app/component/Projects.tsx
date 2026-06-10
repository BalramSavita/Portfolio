"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Container from "./Container";
import SectionTitle from "./SectionTitle";

const projects = [
  {
    title: "PG Life - Rental Listing Web App",
    description:
      "Full-stack platform enabling PG owners to create, update, and manage property listings with real-time data sync. Built a responsive React.js frontend and RESTful Node.js backend backed by a normalised MySQL schema with dynamic search and multi-filter functionality.",
    tags: ["React.js", "Node.js", "MySQL", "REST APIs", "JavaScript"],
    github: "https://github.com/BalramSavita/PG-LIFE-APPLICATION",
    demo: null,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80&fit=crop",
  },
  {
    title: "Chat Vista",
    description:
      "Real-time chat web application built with Node.js, Express, and EJS featuring live messaging, a clean responsive UI, and persistent chat history.",
    tags: ["Node.js", "Express", "JavaScript", "EJS", "CSS"],
    github: "https://github.com/BalramSavita/CHAT-VISTA",
    demo: null,
    image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&q=80&fit=crop",
  },
  {
    title: "Skill Barter System",
    description:
      "MERN-based platform enabling users to exchange skills and connect with learners through a matchmaking interface with user profiles and request management.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/BalramSavita",
    demo: null,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80&fit=crop",
  },
  {
    title: "Retail Analysis Dashboard",
    description:
      "End-to-end retail data analysis covering data cleaning, SQL querying, and transformation. Deployed interactive Power BI dashboards visualising sales performance, customer trends, and product demand.",
    tags: ["Python", "Power BI", "SQL", "Microsoft Excel"],
    github: "https://github.com/BalramSavita/Retail-Analysis-of-AV-Consultancy-Firm",
    demo: null,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&fit=crop",
  },
  {
    title: "Customer Churn Analysis & Retention",
    description:
      "Predictive churn model using Power BI and Excel to identify at-risk customers and enable proactive retention. Implemented customer segmentation by churn-risk tier for targeted marketing campaigns.",
    tags: ["Python", "Power BI", "Excel", "Predictive Modelling"],
    github: "https://github.com/BalramSavita/CUSTOMER-CHURN-ANALYSIS-RETENTION",
    demo: null,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&fit=crop",
  },
  {
    title: "Image Colorization Model",
    description:
      "Deep learning model for colorizing grayscale images trained on the CIFAR-10 dataset using convolutional neural networks. Achieves realistic color reconstruction from black-and-white inputs.",
    tags: ["Python", "Deep Learning", "CIFAR-10", "Jupyter"],
    github: "https://github.com/BalramSavita/Image-Colorization-Model",
    demo: null,
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&q=80&fit=crop",
  },
  {
    title: "My Portfolio",
    description:
      "Personal portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS. Features animated sections, interactive project showcase, smooth scroll navigation, and fully responsive design.",
    tags: ["Next.js", "React 19", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/BalramSavita",
    demo: null,
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80&fit=crop",
  },
];

type Project = (typeof projects)[number];
type Phase = "idle" | "out" | "in";

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="glass-card overflow-hidden group card-hover flex flex-col h-full">
      <div className="relative h-40 sm:h-44 md:h-48 overflow-hidden shrink-0">
        <Image
          src={project.image}
          alt={project.title}
          fill
          style={{ objectFit: "cover" }}
          className="transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-all duration-300 group-hover:from-black/50" />
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h3 className="text-base sm:text-lg font-bold mb-2 line-clamp-1 group-hover:text-teal-400 transition-colors duration-200">
          {project.title}
        </h3>
        <p className="text-zinc-400 text-sm leading-relaxed mb-3 line-clamp-3 flex-1">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 hover:bg-teal-500/20 transition-colors duration-150"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-2 mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600/90 hover:bg-teal-500 transition-colors duration-200 text-xs font-medium"
          >
            <FaGithub size={12} />
            GitHub
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-600 hover:border-teal-500/60 hover:text-teal-400 transition-all duration-200 text-xs font-medium"
            >
              <FaExternalLinkAlt size={10} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

const DURATION = 200;
const OFFSET = 36;

function slideStyle(phase: Phase, dir: "left" | "right"): React.CSSProperties {
  const tx = (px: number) => `translateX(${px}px)`;
  const eased = `opacity ${DURATION}ms ease-in-out, transform ${DURATION}ms ease-in-out`;

  if (phase === "out") {
    return {
      opacity: 0,
      transform: tx(dir === "right" ? OFFSET : -OFFSET),
      transition: eased,
    };
  }
  if (phase === "in") {
    // Snap to entry start position instantly (no transition), then browser will
    // transition to "idle" on the next paint.
    return {
      opacity: 0,
      transform: tx(dir === "right" ? -OFFSET : OFFSET),
      transition: "none",
    };
  }
  // idle
  return {
    opacity: 1,
    transform: tx(0),
    transition: eased,
  };
}

export default function Projects() {
  const [current, setCurrent] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [dir, setDir] = useState<"left" | "right">("right");
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);
  const total = projects.length;
  const idx2 = (current + 1) % total;

  const goTo = useCallback(
    (next: number, d: "left" | "right") => {
      if (phase !== "idle") return;
      setDir(d);
      // Phase 1: slide OUT current content
      setPhase("out");
      setTimeout(() => {
        // Phase 2: swap content + snap to entry position (no transition)
        setCurrent(next);
        setPhase("in");
        // Phase 3: after browser paints the "in" position, transition to idle
        setTimeout(() => setPhase("idle"), 20);
      }, DURATION);
    },
    [phase]
  );

  const prev = useCallback(
    () => goTo((current - 1 + total) % total, "left"),
    [current, goTo, total]
  );
  const next = useCallback(
    () => goTo((current + 1) % total, "right"),
    [current, goTo, total]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => goTo((current + 1) % total, "right"), 3500);
    return () => clearInterval(id);
  }, [current, paused, goTo, total]);

  return (
    <section
      id="projects"
      className="section-padding"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Container>
        <SectionTitle title="Projects" subtitle="FEATURED WORK" />

        <div className="relative">
          {/* Prev / Next arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 sm:-translate-x-4 md:-translate-x-5 z-10 w-8 h-8 md:w-10 md:h-10 rounded-full glass-card flex items-center justify-center text-zinc-400 hover:text-teal-400 hover:scale-110 transition-all duration-200"
            aria-label="Previous project"
          >
            <FaChevronLeft size={12} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 sm:translate-x-4 md:translate-x-5 z-10 w-8 h-8 md:w-10 md:h-10 rounded-full glass-card flex items-center justify-center text-zinc-400 hover:text-teal-400 hover:scale-110 transition-all duration-200"
            aria-label="Next project"
          >
            <FaChevronRight size={12} />
          </button>

          {/* Slide — 2 cards on desktop, 1 on mobile */}
          <div
            style={slideStyle(phase, dir)}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5"
            onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const diff = touchStartX.current - e.changedTouches[0].clientX;
              if (diff > 50) next();
              else if (diff < -50) prev();
            }}
          >
            <ProjectCard project={projects[current]} />
            <div className="hidden md:block">
              <ProjectCard project={projects[idx2]} />
            </div>
          </div>
        </div>

        {/* Auto-advance progress bar */}
        <div className="h-0.5 bg-zinc-800 rounded-full mt-5 overflow-hidden">
          {!paused && (
            <div key={`bar-${current}`} className="h-full bg-teal-500/60 rounded-full progress-bar" />
          )}
        </div>

        {/* Dots */}
        <div className="flex justify-center items-center gap-2 mt-4">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > current ? "right" : "left")}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? "w-6 h-2 bg-teal-500"
                  : i === idx2
                  ? "w-3 h-2 bg-teal-400/50"
                  : "w-2 h-2 bg-zinc-600 hover:bg-zinc-400"
              }`}
              aria-label={`Go to project ${i + 1}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
