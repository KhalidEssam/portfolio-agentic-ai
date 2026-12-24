"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import profileData from "@/data/profileData.json";
import SectionHeader from "./ui/SectionHeader";
import { slideInLeft, SPRING } from "@/lib/animations";

const TAG_PRIORITY: Record<string, "green" | "violet" | "neutral"> = {
  NestJS:   "green",
  "Node.js": "green",
  FastAPI:  "green",
  Python:   "green",
  React:    "violet",
  "Next.js":"violet",
  TypeScript:"violet",
  PostgreSQL:"violet",
};

type Project = (typeof profileData.projects)[number];
type ProjectSpotlightProps = Pick<Project, "name" | "description" | "live"> & {
  caseStudy: NonNullable<Project["caseStudy"]>;
};

function ProjectSpotlight({ name, description, live, caseStudy }: ProjectSpotlightProps) {
  const { role, image, previewUrl, technicalHighlights } = caseStudy;

  return (
    <div className="mb-5">
      <div className="grid items-center gap-6 md:grid-cols-2 lg:gap-8">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary-500">
            {role}
          </p>
          <h3 className="text-3xl font-black tracking-tight text-white sm:text-4xl">{name}</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
            {description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary-200 bg-primary-50 px-3 text-sm font-semibold text-primary-500 transition-colors hover:bg-primary-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
            >
              Visit {name} <FaExternalLinkAlt aria-hidden="true" className="text-xs" />
            </a>
            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm font-medium text-slate-300 underline decoration-slate-500 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
            >
              Explore the app preview
            </a>
          </div>
        </div>

        <Image
          {...image}
          className="h-auto w-full rounded-lg border border-white/10"
          sizes="(min-width: 1152px) 520px, (min-width: 768px) 50vw, 100vw"
        />
      </div>

      <dl className="mt-6 grid gap-x-8 gap-y-4 border-t border-white/10 pt-5 sm:grid-cols-2">
        {technicalHighlights.map(({ title, description }) => (
          <div key={title}>
            <dt className="text-sm font-semibold text-white">{title}</dt>
            <dd className="mt-1 max-w-lg text-sm leading-relaxed text-slate-400">{description}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Projects() {
  const { projects } = profileData;

  return (
    <section
      id="projects"
      className="py-20 px-4"
      style={{
        background: "rgba(255,255,255,0.01)",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader index="04" label="Projects" title="Featured Work" />

        <div className="flex flex-col gap-4 mt-2">
          {projects.map((project, i) => {
            const num     = String(i + 1).padStart(2, "0");
            const isFirst = i === 0;

            return (
              <motion.div
                key={project.name}
                className={`relative rounded-xl p-6 overflow-hidden ${isFirst ? "animate-glow-border" : ""}`}
                style={{
                  background: isFirst ? "rgba(0,255,136,0.025)" : "#0d0d12",
                  border: `1px solid ${isFirst ? "rgba(0,255,136,0.22)" : "rgba(255,255,255,0.07)"}`,
                }}
                variants={slideInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ ...SPRING, delay: i * 0.12 }}
                whileHover={project.caseStudy ? undefined : {
                  x: 6,
                  borderColor: "rgba(0,255,136,0.22)",
                  background: "rgba(0,255,136,0.02)",
                }}
              >
                {/* Number badge */}
                <span
                  className="absolute -top-px left-4 px-2 text-[10px] font-black tracking-[1px]"
                  style={{
                    background: "#080808",
                    color: isFirst ? "#00ff88" : "#475569",
                  }}
                >
                  {num}
                </span>

                <div className="mt-1">
                  {project.caseStudy ? (
                    <ProjectSpotlight
                      name={project.name}
                      description={project.description}
                      live={project.live}
                      caseStudy={project.caseStudy}
                    />
                  ) : (
                    <ProjectSummary project={project} />
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => {
                      const v = TAG_PRIORITY[tech] ?? "neutral";
                      return (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[9px] font-semibold"
                          style={{
                            border: `1px solid ${v === "green" ? "rgba(0,255,136,0.22)" : v === "violet" ? "rgba(139,92,246,0.22)" : "rgba(255,255,255,0.07)"}`,
                            color:  v === "green" ? "#00ff88" : v === "violet" ? "#a78bfa" : project.caseStudy ? "#94a3b8" : "#475569",
                            background: v === "green" ? "rgba(0,255,136,0.08)" : v === "violet" ? "rgba(139,92,246,0.10)" : "rgba(255,255,255,0.03)",
                          }}
                        >
                          {tech}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectSummary({ project }: { project: Project }) {
  return (
    <>
      <div className="mb-2 flex items-start justify-between">
        <motion.h3
          className="text-[15px] font-bold text-white"
          whileHover={{ color: "#00ff88" }}
          transition={{ duration: 0.15 }}
        >
          {project.name}
        </motion.h3>
        <div className="ml-4 flex flex-shrink-0 gap-3">
          {project.link && (
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub`}
              className="text-base"
              style={{ color: "#475569" }}
              whileHover={{ color: "#00ff88", y: -2 }}
              transition={{ duration: 0.15 }}
            >
              <FaGithub />
            </motion.a>
          )}
          {project.live && (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} live`}
              className="text-sm"
              style={{ color: "#475569" }}
              whileHover={{ color: "#00ff88", y: -2 }}
              transition={{ duration: 0.15 }}
            >
              <FaExternalLinkAlt />
            </motion.a>
          )}
        </div>
      </div>

      <p className="mb-3 text-xs leading-[1.7]" style={{ color: "#64748b" }}>
        {project.description}
      </p>
    </>
  );
}
