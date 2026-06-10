import Container from "./Container";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section id="about" className="section-padding">
      <Container>
        <SectionTitle title="About Me" subtitle="WHO I AM" />

        <div className="glass-card p-4 sm:p-6 md:p-8 space-y-4 md:space-y-6">
          <p className="text-zinc-400 text-sm sm:text-base md:text-lg leading-7 md:leading-8">
            I&apos;m a Computer Science & Engineering graduate from{" "}
            <span className="text-white font-medium">GLA University, Mathura</span>{" "}
            (2021-2025), currently working as a{" "}
            <span className="text-white font-medium">Junior Software Engineer at Sphinx Worldbiz Limited</span>.
            I build scalable backend services, RESTful APIs, and enterprise software solutions
            using <span className="text-teal-400">Node.js, NestJS, TypeScript, and PostgreSQL</span>.
          </p>

          <p className="text-zinc-400 text-sm sm:text-base md:text-lg leading-7 md:leading-8">
            My background also spans data analytics and business intelligence — I used{" "}
            <span className="text-teal-400">Tableau, Power BI, and Excel</span> professionally
            during my time at{" "}
            <span className="text-white font-medium">Primasonic Spectrum Pvt. Ltd.</span>,
            where I built automated dashboards and delivered actionable insights for enterprise clients.
            Beyond work, I actively solve problems on LeetCode with{" "}
            <span className="text-white font-medium">200+ problems</span> solved across
            arrays, trees, graphs, and dynamic programming.
          </p>

          <div className="flex flex-wrap gap-3 md:gap-6 pt-2 text-xs sm:text-sm text-zinc-500">
            <span>Mathura, Uttar Pradesh, India</span>
            <span>B.Tech - CSE, GLA University (2025)</span>
            <span>imbalramm@gmail.com</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
