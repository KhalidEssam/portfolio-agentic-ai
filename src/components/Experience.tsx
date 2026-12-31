import profile from "@/data/profileData.json";
import SectionHeader from "./ui/SectionHeader";
import AnimatedSection from "./ui/AnimatedSection";

export default function Experience() {
  return (
    <section id="experience" className="section shell">
      <SectionHeader index="05" label="Experience" title="Where I’ve worked" />
      {profile.experience.map(job => (
        <AnimatedSection className="split-row" key={job.company}>
          <p className={job.period.includes("Present") ? "accent" : ""}>{job.period}</p>
          <div>
            <h3>{job.role}</h3>
            <p className="mt-1 mb-4 text-[var(--heading)]">{job.company} · {job.location}</p>
            <p>{job.description}</p>
            <p className="stack">{job.technologies.join(" · ")}</p>
          </div>
        </AnimatedSection>
      ))}
      <h3 className="subheading">Education</h3>
      {profile.education.map(edu => (
        <div className="split-row" key={edu.institution}>
          <h4>{edu.degree}</h4>
          <p>{edu.institution} · {edu.description}</p>
        </div>
      ))}
      <div className="split-row">
        <h4>Certification</h4>
        <p>{profile.certifications.join(" · ")}</p>
      </div>
    </section>
  );
}
