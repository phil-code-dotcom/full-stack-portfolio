import { motion } from "framer-motion";
import { ExternalLink, ArrowRight, AlertCircle } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Reveal } from "./Reveal";

function ProjectImage({ project }) {
  return (
    <div className="relative aspect-video overflow-hidden bg-[var(--color-bg-elevated)]">
      {project.imageUrl && (
        <img
          src={project.imageUrl}
          alt={`${project.title} preview`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.nextElementSibling.style.display = "flex";
          }}
        />
      )}
      <div
        className={`hidden w-full h-full items-center justify-center bg-[var(--color-bg-elevated)] font-mono text-xl font-medium text-[var(--color-text-muted)]`}
        aria-hidden="true"
      >
        {project.title}
        <span className="ml-2 text-sm text-[var(--color-accent)]">[TODO: add screenshot]</span>
      </div>
      {project.featured && (
        <span className="absolute top-4 left-4 tag text-xs">
          Featured
        </span>
      )}
    </div>
  );
}

function StackTags({ stack }) {
  return (
    <div className="flex flex-wrap gap-2 mt-4" role="list" aria-label="Technology stack">
      {stack.map((tech) => (
        <span
          key={tech}
          className="px-2.5 py-1 text-xs font-medium rounded bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-[var(--color-text-muted)]"
          role="listitem"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

function ActionButtons({ project }) {
  return (
    <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--color-border)]">
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary flex-1 sm:flex-none"
      >
        <ExternalLink className="w-4 h-4" aria-hidden="true" />
        Live Demo
      </a>
      {project.codeUrl && (
        <a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary flex-1 sm:flex-none gap-2"
        >
          <FaGithub className="w-4 h-4" aria-hidden="true" />
          Code
        </a>
      )}
      {!project.codeUrl && (
        <button
          className="btn-secondary flex-1 sm:flex-none gap-2 opacity-50 cursor-not-allowed"
          disabled
          aria-label="Code repository not available"
        >
          <FaGithub className="w-4 h-4" aria-hidden="true" />
          Code
        </button>
      )}
    </div>
  );
}

function Disclosure({ disclosure }) {
  if (!disclosure) return null;
  return (
    <div
      className="mt-4 p-3 rounded-lg bg-[var(--color-accent-bg)] border border-[var(--color-accent-border)] flex items-start gap-2"
      role="note"
    >
      <AlertCircle className="w-4 h-4 text-[var(--color-accent)] flex-shrink-0 mt-0.5" aria-hidden="true" />
      <p className="text-sm text-[var(--color-text-muted)]">{disclosure}</p>
    </div>
  );
}

export function ProjectCard({ project, index = 0 }) {
  return (
    <article className="card group">
      <Reveal delay={index * 0.1}>
        <ProjectImage project={project} />
      </Reveal>

      <div className="p-6">
        <Reveal delay={index * 0.1 + 0.1}>
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <h3 className="text-xl font-bold text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-[var(--color-accent)] font-medium mt-1">{project.tagline}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={index * 0.1 + 0.15}>
          <p className="text-[var(--color-text-muted)] text-sm mb-4">{project.problem}</p>
        </Reveal>

        <Reveal delay={index * 0.1 + 0.2}>
          <p className="text-[var(--color-text-muted)] text-sm mb-4 line-clamp-3">{project.description}</p>
        </Reveal>

        <Reveal delay={index * 0.1 + 0.25}>
          <div className="flex items-center gap-2 text-xs text-[var(--color-text-subtle)] font-mono mb-4">
            <span>Role:</span>
            <span className="text-[var(--color-text)]">{project.role}</span>
          </div>
        </Reveal>

        <Reveal delay={index * 0.1 + 0.3}>
          <StackTags stack={project.stack} />
        </Reveal>

        <Reveal delay={index * 0.1 + 0.35}>
          <Disclosure disclosure={project.disclosure} />
        </Reveal>

        <Reveal delay={index * 0.1 + 0.4}>
          <ActionButtons project={project} />
        </Reveal>
      </div>
    </article>
  );
}