import { useArabic } from "@/hooks/useArabic";
import * as arabic from "@/data/arabic";
import Image from "next/image";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import profile from "@/data/profileData.json";
import AnimatedSection from "./ui/AnimatedSection";
import SectionHeader from "./ui/SectionHeader";
import KDeckDiagram from "./KDeckDiagram";

type Project = (typeof profile.projects)[number];

function CaseStudy({ project }: { project: Project }) {
  const ar = useArabic();
  if (!project.caseStudy) return null;
  const { role, previewUrl, image, technicalHighlights } = project.caseStudy;

  return (
    <details className="study">
      <summary>{ar ? "كيف طوّرت" : "How I built"} {project.name} <FiPlus /></summary>
      <div className="study-content">
        <div>
          <p className="accent">{ar ? "المالك والمطوّر" : role}</p>
          <Image {...image} alt={ar ? "هاتف يعرض اختصارات KDeck بجانب شاشة حاسوب ويندوز" : image.alt} sizes="(min-width: 760px) 520px, 90vw" className="my-5 rounded-xl" />
          {project.name === "KDeck" && <KDeckDiagram />}
        </div>
        <div>
          <dl>
            {technicalHighlights.map(item => (
              <div key={item.title} className="mb-5">
                <dt className="font-semibold">{(ar && arabic.highlights[item.title]?.title) || item.title}</dt>
                <dd className="mt-1">{(ar && arabic.highlights[item.title]?.description) || item.description}</dd>
              </div>
            ))}
          </dl>
          <p className="stack">{project.technologies.join(" · ")}</p>
          <a className="text-link mt-4" href={previewUrl} target="_blank" rel="noopener noreferrer">
            {ar ? "استكشف التطبيق" : "Explore the app preview"} <FiArrowUpRight />
          </a>
        </div>
      </div>
    </details>
  );
}

export default function Projects() {
  const ar = useArabic();
  const projects = profile.projects.map(project => ({
    ...project,
    ...(ar ? arabic.projects[project.name] : {}),
    id: project.name,
  }));
  return (
    <section id="projects" className="section shell">
      <SectionHeader index="01" label={ar ? "مشاريعي" : "Projects"} title={ar ? "أعمال مختارة" : "Selected work"} />
      <div className="work-grid">
        {projects.map(project => project.preview && (
          <AnimatedSection key={project.id}>
            <article className="scroll-mt-8" id={project.id === "KDeck" ? "kdeck" : undefined}>
              <a className="project-link" href={project.live} target="_blank" rel="noopener noreferrer">
                <div className="preview">
                  <div className="browser-bar">
                    <span aria-hidden="true" />
                    <bdi dir="ltr">{new URL(project.live).hostname}</bdi>
                  </div>
                  <Image src={project.preview} alt="" width={1440} height={900} unoptimized />
                </div>
                <h3>{project.name} <FiArrowUpRight /></h3>
              </a>
              <p className="project-copy">{project.description}</p>
            </article>
          </AnimatedSection>
        ))}
      </div>
      {projects.filter(project => project.caseStudy).map(project => (
        <CaseStudy key={project.id} project={project} />
      ))}
      <h3 className="subheading">{ar ? "مشاريع أخرى" : "More projects"}</h3>
      {projects.filter(project => !project.preview).map(project => (
        <article className="split-row" key={project.id}>
          <h4>{project.name}</h4>
          <div>
            <p>{project.description}</p>
            <p className="stack">{project.technologies.join(" · ")}</p>
            {(project.link || project.live) && (
              <a href={project.link || project.live} target="_blank" rel="noopener noreferrer" className="text-link mt-3">
                {ar ? (project.link ? "عرض على GitHub" : "زيارة الموقع") : (project.link ? "View on GitHub" : "Visit site")} <FiArrowUpRight />
              </a>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
