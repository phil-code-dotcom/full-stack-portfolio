import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section
      id="projects"
      className="section bg-[var(--color-bg-elevated)]/50"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <Reveal delay={0.1}>
          <SectionLabel>projects</SectionLabel>
        </Reveal>

        <Reveal delay={0.2}>
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] mb-3"
          >
            Selected Work
          </h2>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="text-[var(--color-text-muted)] mb-10 max-w-2xl">
            Three projects I designed and built end-to-end. Each solves a real
            problem with clean code and deployed infrastructure.
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.6}>
          <div className="mt-12 text-center">
            <p className="text-[var(--color-text-muted)] font-mono text-sm">
              More on <a href="https://github.com/phil-code-dotcom" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent)] hover:underline">GitHub</a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}