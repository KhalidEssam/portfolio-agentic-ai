import { useArabic } from "@/hooks/useArabic";
import { skills as arabicSkills } from "@/data/arabic";
import profile from "@/data/profileData.json";
import SectionHeader from "./ui/SectionHeader";

export default function Skills() {
  const ar = useArabic();
  return (
    <section id="skills" className="section shell">
      <SectionHeader index="04" label={ar ? "مهاراتي" : "Skills"} title={ar ? "التقنيات التي أستخدمها" : "Tech stack"} />
      {Object.entries(profile.skills).map(([category, skills]) => (
        <div className="split-row skills" key={category}>
          <h3>{ar ? arabicSkills[category as keyof typeof arabicSkills] : category}</h3>
          <ul>{skills.map(skill => <li key={skill} dir="ltr">{skill}</li>)}</ul>
        </div>
      ))}
    </section>
  );
}
