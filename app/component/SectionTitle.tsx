export default function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-6 sm:mb-10 md:mb-16">
      <p className="text-teal-500 text-xs sm:text-sm tracking-widest mb-2 md:mb-3">
        {subtitle}
      </p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
        {title}
      </h2>
    </div>
  );
}
