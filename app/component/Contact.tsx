import Link from "next/link";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Container from "./Container";
import SectionTitle from "./SectionTitle";

const links = [
  {
    href: "mailto:imbalramm@gmail.com",
    label: "imbalramm@gmail.com",
    icon: FaEnvelope,
    external: false,
  },
  {
    href: "https://linkedin.com/in/balram-savita-878518271/",
    label: "linkedin.com/in/balram-savita-878518271",
    icon: FaLinkedin,
    external: true,
  },
  {
    href: "https://github.com/BalramSavita",
    label: "github.com/BalramSavita",
    icon: FaGithub,
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-12 md:py-16">
      <Container>
        <SectionTitle title="Contact" subtitle="GET IN TOUCH" />

        <p className="text-zinc-400 text-sm md:text-base mb-6 md:mb-10">
          Let&apos;s connect and build something great.
        </p>

        <div className="flex flex-col gap-4 md:gap-5">
          {links.map(({ href, label, icon: Icon, external }) => (
            <Link
              key={href}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex items-center gap-3 md:gap-4 text-zinc-400 hover:text-white transition group w-fit max-w-full"
            >
              <Icon size={18} className="text-teal-400 group-hover:text-teal-300 transition shrink-0" />
              <span className="text-sm md:text-base break-all">{label}</span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
