import Container from "./Container";

const stats = [
  { value: "200+", label: "LeetCode Problems" },
  { value: "6+",   label: "Projects Built"    },
  { value: "20+",  label: "Technologies"      },
  { value: "3",    label: "Certifications"    },
];

export default function Stats() {
  return (
    <section className="section-padding">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {stats.map((item) => (
            <div key={item.label} className="glass-card card-hover p-4 sm:p-6 md:p-8 text-center">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">{item.value}</h3>
              <p className="text-zinc-400 text-xs sm:text-sm mt-2 md:mt-3">{item.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
