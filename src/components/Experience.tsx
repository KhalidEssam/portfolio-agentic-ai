import { useArabic } from "@/hooks/useArabic";
import { jobs, education } from "@/data/arabic";
import profile from "@/data/profileData.json";
import SectionHeader from "./ui/SectionHeader";
import AnimatedSection from "./ui/AnimatedSection";

export default function Experience() {
  const ar = useArabic();
  return (
    <section id="experience" className="section shell">
      <SectionHeader index="05" label={ar ? "خبراتي" : "Experience"} title={ar ? "مسيرتي المهنية" : "Where I’ve worked"} />
      {profile.experience.map(entry => {
        const job = ar ? { ...entry, ...jobs[entry.company] } : entry;
        return (
          <AnimatedSection className="split-row" key={entry.company}>
            <p className={entry.period.includes("Present") ? "accent" : ""}>{job.period}</p>
            <div>
              <h3>{job.role}</h3>
              <p className="mt-1 mb-4 text-[var(--heading)]"><bdi>{job.company}</bdi> · {job.location}</p>
              <p>{job.description}</p>
              <p className="stack">{job.technologies.join(" · ")}</p>
            </div>
          </AnimatedSection>
        );
      })}
      <h3 className="subheading">{ar ? "التعليم" : "Education"}</h3>
      {profile.education.map(edu => (
        <div className="split-row" key={edu.institution}>
          <h4>{ar ? "بكالوريوس علوم الحاسب" : edu.degree}</h4>
          <p>{(ar && education[edu.institution]) || `${edu.institution} · ${edu.description}`}</p>
        </div>
      ))}
      <div className="split-row">
        <h4>{ar ? "الشهادات" : "Certification"}</h4>
        <p>{ar ? "خريج أكاديمية AWS للخدمات السحابية من أمازون" : profile.certifications.join(" · ")}</p>
      </div>
    </section>
  );
}
