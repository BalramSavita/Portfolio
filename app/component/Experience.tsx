import Container from "./Container";
import SectionTitle from "./SectionTitle";

const experiences = [
  {
    role: "Junior Software Engineer",
    company: "Sphinx Worldbiz Limited",
    duration: "May 2026 – Present",
    description:
      "Working on backend development, API integrations, and enterprise software solutions. Contributing to scalable applications by developing RESTful services, implementing business logic, managing databases, and collaborating with cross-functional teams.",
    points: [
      "Develop and maintain backend services and RESTful APIs.",
      "Implement business logic and database operations for enterprise applications.",
      "Integrate internal and third-party systems through secure API communication.",
      "Troubleshoot and optimize application performance.",
      "Participate in code reviews, testing, and deployment activities.",
      "Collaborate with product, QA, and engineering teams to deliver reliable software.",
    ],
  },
  {
    role: "IT Analyst",
    company: "Primasonic Spectrum Pvt. Ltd.",
    duration: "June 2025 – Dec 2025",
    description:
      "Supported business operations through data analysis, reporting, and dashboard development. Worked with Tableau and Power BI to transform business data into actionable insights and improve decision-making processes.",
    points: [
      "Developed interactive dashboards and reports using Tableau and Power BI.",
      "Automated reporting workflows, eliminating hours of manual reporting.",
      "Analyzed business and operational data to identify trends and performance metrics.",
      "Gathered stakeholder requirements and delivered data-driven solutions.",
      "Supported 5+ enterprise AV system integration projects end-to-end.",
      "Configured AV device software and enterprise networking setups.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <Container>
        <SectionTitle title="Experience" subtitle="PROFESSIONAL JOURNEY" />

        <div className="space-y-6 md:space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="glass-card p-4 sm:p-6 md:p-8">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3 md:mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold">{exp.role}</h3>
                  <p className="text-teal-400 text-sm md:text-base">{exp.company}</p>
                </div>
                <span className="text-zinc-500 text-xs sm:text-sm shrink-0 glass-card px-3 py-1 rounded-full">
                  {exp.duration}
                </span>
              </div>

              <p className="text-zinc-400 text-sm md:text-base mb-4 md:mb-6">{exp.description}</p>

              <ul className="space-y-2 md:space-y-3">
                {exp.points.map((point, idx) => (
                  <li key={idx} className="text-zinc-400 text-sm md:text-base flex gap-2">
                    <span className="text-teal-400 mt-1 shrink-0">&#8226;</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
