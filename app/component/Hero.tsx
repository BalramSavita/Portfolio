import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Container from "./Container";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden py-20">

      <div className="glow-blue top-20 left-10" />
      <div className="glow-purple bottom-10 right-10" />

      <Container>
        <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-16 w-full">

          <div className="flex-1 text-center md:text-left">

            <p className="text-teal-400 text-xs sm:text-sm tracking-widest mb-3 md:mb-4">
              SOFTWARE ENGINEER
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black mb-4 md:mb-6">
              Hi, I&apos;m{" "}
              <span className="gradient-text">
                Balram 
              </span>
            </h1>

            <p className="text-zinc-400 text-base sm:text-lg md:text-xl leading-7 md:leading-9 max-w-2xl mx-auto md:mx-0">
              Full-Stack Software Engineer specializing in backend development,
              enterprise systems, and data-driven solutions. Currently building
              production-grade applications at{" "}
              <span className="text-white font-medium">Sphinx Worldbiz Limited</span>{" "}
              using Node.js, NestJS, and PostgreSQL. With a foundation in
              Computer Science, experience spanning software engineering,
              analytics, and machine learning. Let&apos;s turn ideas into
              innovative digital solutions.
            </p>

            <div className="flex gap-3 md:gap-4 mt-6 md:mt-10 flex-wrap justify-center md:justify-start">
              <a
                href="/Balram_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 sm:px-8 sm:py-4 rounded-xl bg-teal-600 hover:bg-teal-700 transition text-sm sm:text-base"
              >
                View Resume
              </a>
              <a
                href="https://github.com/BalramSavita"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card px-5 py-2.5 sm:px-8 sm:py-4 hover:border-zinc-500 transition text-sm sm:text-base"
              >
                View Projects
              </a>
            </div>

            <div className="flex gap-5 mt-6 md:mt-8 items-center justify-center md:justify-start">
              <Link href="mailto:imbalramm@gmail.com" className="text-zinc-400 hover:text-white transition" aria-label="Email">
                <FaEnvelope size={20} />
              </Link>
              <Link href="https://linkedin.com/in/balram-savita-878518271/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition" aria-label="LinkedIn">
                <FaLinkedin size={20} />
              </Link>
              <Link href="https://github.com/BalramSavita" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition" aria-label="GitHub">
                <FaGithub size={20} />
              </Link>
            </div>
          </div>

          <div className="flex-shrink-0">
            <div className="relative w-40 h-40 sm:w-52 sm:h-52 md:w-72 md:h-72 rounded-full overflow-hidden ring-4 ring-teal-500/30">
              <Image
                src="/2da3a1e1-279b-4654-8a1b-9b429f68209a.jpg"
                alt="Balram Savita"
                fill
                style={{ objectFit: "cover" }}
                priority
              />
            </div>
          </div>

        </div>
      </Container>

    </section>
  );
}
