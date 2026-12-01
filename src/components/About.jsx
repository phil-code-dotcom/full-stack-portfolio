import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section
      id="about"
      className="section bg-[var(--color-bg-elevated)]/50"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <Reveal delay={0.1}>
          <SectionLabel>about</SectionLabel>
        </Reveal>

        <Reveal delay={0.2}>
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] mb-6"
          >
            About Me
          </h2>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="prose max-w-none text-[var(--color-text-muted)] leading-relaxed space-y-6">
            <p className="text-lg">
              {profile.motivation}
            </p>
            <p>
              {profile.skilledAt}
            </p>
            <p className="font-medium text-[var(--color-text)]">
              {profile.lookingFor}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-6 bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-xl">
              <div className="text-3xl sm:text-4xl font-bold text-[var(--color-accent)] font-mono">3</div>
              <div className="text-sm text-[var(--color-text-muted)] mt-1">Projects Shipped</div>
            </div>
            <div className="p-6 bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-xl">
              <div className="text-3xl sm:text-4xl font-bold text-[var(--color-accent)] font-mono">2+</div>
              <div className="text-sm text-[var(--color-text-muted)] mt-1">Years Coding</div>
            </div>
            <div className="p-6 bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-xl">
              <div className="text-3xl sm:text-4xl font-bold text-[var(--color-accent)] font-mono">10+</div>
              <div className="text-sm text-[var(--color-text-muted)] mt-1">Technologies</div>
            </div>
            <div className="p-6 bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-xl">
              <div className="text-3xl sm:text-4xl font-bold text-[var(--color-accent)] font-mono">100%</div>
              <div className="text-sm text-[var(--color-text-muted)] mt-1">Open Source</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}