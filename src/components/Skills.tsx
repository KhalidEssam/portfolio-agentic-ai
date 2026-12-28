import profile from "@/data/profileData.json";
import SectionHeader from "./ui/SectionHeader";

export default function Skills() {
  return (
    <section id="skills" className="section shell">
      <SectionHeader index="04" label="Skills" title="Tech stack" />
      {Object.entries(profile.skills).map(([category, skills]) => (
        <div className="split-row skills" key={category}>
          <h3>{category}</h3>
          <ul>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
        </div>
      ))}
    </section>
  );
}
