import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./Reveal";
import { ArrowRight, Target, Users, BookOpen, Code } from "lucide-react";

const nextItems = [
  {
    icon: Target,
    title: "Ship Real Features",
    description: "Contribute to production systems that users rely on daily.",
  },
  {
    icon: Users,
    title: "Learn from Senior Engineers",
    description: "Grow through code reviews, architecture discussions, and mentorship.",
  },
  {
    icon: BookOpen,
    title: "Own Larger Systems",
    description: "Progress toward end-to-end ownership of complex product areas.",
  },
  {
    icon: Code,
    title: "Write Clean, Maintainable Code",
    description: "Build with testing, documentation, and long-term thinking.",
  },
];

export function Next() {
  return (
    <section
      id="next"
      className="section"
      aria-labelledby="next-heading"
    >
      <div className="container">
        <Reveal delay={0.1}>
          <SectionLabel>what's next</SectionLabel>
        </Reveal>

        <Reveal delay={0.2}>
          <h2
            id="next-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] mb-3"
          >
            What I&apos;m Looking For
          </h2>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="text-[var(--color-text-muted)] mb-10 max-w-2xl text-lg">
            {profile.lookingFor}
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {nextItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                className="card p-6 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--color-accent-bg)] border border-[var(--color-accent-border)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <item.icon className="w-5 h-5 text-[var(--color-accent)]" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-text)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.7}>
          <div className="mt-16 p-8 rounded-2xl bg-[var(--color-card-bg)] border border-[var(--color-card-border)] text-center">
            <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">
              Ready to build something together?
            </h3>
            <p className="text-[var(--color-text-muted)] mb-6 max-w-xl mx-auto">
              I'm actively interviewing for full-stack engineering roles. If you
              think I'd be a good fit for your team, let's talk.
            </p>
            <a
              href="#contact"
              className="btn-primary inline-flex"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get In Touch
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}