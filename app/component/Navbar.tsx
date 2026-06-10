"use client";

import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const links = [
  { label: "Home",       href: "#home"       },
  { label: "About",      href: "#about"      },
  { label: "Education",  href: "#education"  },
  { label: "Skills",     href: "#skills"     },
  { label: "Experience", href: "#experience" },
  { label: "Projects",   href: "#projects"   },
  { label: "Contact",    href: "#contact"    },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links.map(l => document.querySelector(l.href));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach(s => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleClick = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-black/80 backdrop-blur-md border-b border-zinc-800" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-12 py-3 sm:py-4">

        <button
          onClick={() => handleClick("#home")}
          className="signature-brand text-3xl sm:text-4xl"
        >
          Balram Savita
        </button>

        {/* desktop links */}
        <div className="hidden md:flex gap-7 text-base">
          {links.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => handleClick(href)}
              className={`transition-colors hover:text-white ${
                active === href.slice(1)
                  ? "text-white font-semibold"
                  : "text-zinc-400"
              }`}
            >
              {label}
              {active === href.slice(1) && (
                <span className="block h-0.5 bg-teal-500 rounded-full mt-0.5" />
              )}
            </button>
          ))}
        </div>

        {/* mobile toggle */}
        <button
          className="md:hidden text-zinc-300 hover:text-white"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {/* mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-black/95 border-t border-zinc-800 px-4 sm:px-6 py-4 flex flex-col gap-4">
          {links.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => handleClick(href)}
              className={`text-left text-sm transition-colors hover:text-white ${
                active === href.slice(1) ? "text-white font-semibold" : "text-zinc-400"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
