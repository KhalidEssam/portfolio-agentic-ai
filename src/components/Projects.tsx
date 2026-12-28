import Image from "next/image";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import profile from "@/data/profileData.json";
import AnimatedSection from "./ui/AnimatedSection";
import SectionHeader from "./ui/SectionHeader";

type Project = (typeof profile.projects)[number];

function CaseStudy({ project }: { project: Project }) {
  if (!project.caseStudy) return null;
  const { role, previewUrl, image, technicalHighlights } = project.caseStudy;

  return (
    <details className="study">
      <summary>How I built {project.name} <FiPlus /></summary>
      <p className="accent">{role}</p>
      <Image {...image} sizes="(min-width: 760px) 520px, 90vw" className="my-5 rounded-xl" />
      <dl>
        {technicalHighlights.map(item => (
          <div key={item.title} className="mb-5">
            <dt className="font-medium text-white">{item.title}</dt>
            <dd className="mt-1">{item.description}</dd>
          </div>
        ))}
      </dl>
      <p className="stack">{project.technologies.join(" · ")}</p>
      <a className="text-link mt-4" href={previewUrl} target="_blank" rel="noopener noreferrer">
        Explore the app preview <FiArrowUpRight />
      </a>
    </details>
  );
}

export default function Projects() {
  const { projects } = profile;
  return (
    <section id="projects" className="section shell">
      <SectionHeader index="01" label="Projects" title="Selected work" />
      <div className="work-grid">
        {projects.filter(project => project.preview).map(project => (
          <AnimatedSection key={project.name}>
            <article>
              <a className="project-link" href={project.live} target="_blank" rel="noopener noreferrer">
                <div className="preview">
                  <Image src={project.preview!} alt="" width={1440} height={900} unoptimized />
                </div>
                <h3>{project.name} <FiArrowUpRight /></h3>
                <p>{new URL(project.live).hostname}</p>
              </a>
              <p className="project-copy">{project.description}</p>
              <CaseStudy project={project} />
            </article>
          </AnimatedSection>
        ))}
      </div>
      <h3 className="subheading">More projects</h3>
      {projects.filter(project => !project.preview).map(project => (
        <article className="split-row" key={project.name}>
          <h4>{project.name}</h4>
          <div>
            <p>{project.description}</p>
            <p className="stack">{project.technologies.join(" · ")}</p>
            {(project.link || project.live) && (
              <a href={project.link || project.live} target="_blank" rel="noopener noreferrer" className="text-link mt-3">
                {project.link ? "View on GitHub" : "Visit site"} <FiArrowUpRight />
              </a>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
