import AnimatedSection from "./AnimatedSection";

export default function SectionHeader({ index, label, title }: {
  index: string;
  label: string;
  title: string;
}) {
  return (
    <AnimatedSection className="section-heading">
      <p className="kicker"><span>{index}</span> {label}</p>
      <h2>{title}</h2>
    </AnimatedSection>
  );
}
