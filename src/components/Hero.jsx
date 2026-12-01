import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Terminal, ArrowRight } from "lucide-react";
import { socials } from "../data/socials";
import { profile } from "../data/profile";
import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./Reveal";

const typingText = [
  "Full-Stack Engineer",
  "React & Data Visualization",
  "FastAPI & Python",
  "Shipping Deployed Products",
];

export function Hero() {
  const [typedIndex, setTypedIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  useEffect(() => {
    if (prefersReducedMotion.current) {
      setCharIndex(typingText[typedIndex].length);
      return;
    }

    const currentText = typingText[typedIndex];
    const speed = isDeleting ? 50 : 100;
    const pause = !isDeleting && charIndex === currentText.length ? 2000 : 0;

    const timeout = setTimeout(() => {
      if (!isDeleting && charIndex < currentText.length) {
        setCharIndex((prev) => prev + 1);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else if (!isDeleting && charIndex === currentText.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setTypedIndex((prev) => (prev + 1) % typingText.length);
      }
    }, speed + pause);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, typedIndex]);

  useEffect(() => {
    const interval = setInterval(() => setShowCursor((prev) => !prev), 530);
    return () => clearInterval(interval);
  }, []);

  const currentText = typingText[typedIndex].slice(0, charIndex);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 dot-pattern opacity-50" aria-hidden="true" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <Reveal delay={0.1}>
              <SectionLabel>hero</SectionLabel>
            </Reveal>

            <Reveal delay={0.2}>
              <h1
                id="hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--color-text)] leading-tight tracking-tight"
              >
                Hi, I&apos;m <span className="text-[var(--color-accent)]">Philip Ajik</span>
              </h1>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-6 flex flex-col sm:flex-row items-center sm:items-start gap-4">
                <div className="flex items-center gap-3 min-h-[48px]">
                  <span className="font-mono text-sm text-[var(--color-text-muted)]">
                    {"> "}
                  </span>
                  <span className="text-lg sm:text-xl font-medium text-[var(--color-text)] min-h-[1.5em]">
                    {currentText}
                    {showCursor && <span className="inline-block w-1 h-6 bg-[var(--color-accent)] ml-1 animate-pulse" aria-hidden="true" />}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <p className="mt-8 text-lg sm:text-xl text-[var(--color-text-muted)] max-w-xl text-balance">
                {profile.headline}
              </p>
            </Reveal>

            <Reveal delay={0.5}>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href="#projects"
                  className="btn-primary group"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  View Projects
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="btn-secondary"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Get In Touch
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.6}>
              <div className="mt-10 flex flex-wrap items-center gap-3" role="list" aria-label="Social links">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-icon group"
                    aria-label={social.ariaLabel}
                  >
                    <social.icon className="w-5 h-5 transition-transform group-hover:scale-110" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.3}>
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-64 h-64 sm:w-72 sm:h-72">
                <div className="absolute inset-0 border-2 border-[var(--color-accent-border)]/30 rounded-full animate-pulse" aria-hidden="true" />
                <div className="absolute inset-0 border-2 border-[var(--color-accent-border)]/10 rounded-full animate-pulse" style={{ animationDelay: "1s" }} aria-hidden="true" />
                <Terminal className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 text-[var(--color-accent)]/20" aria-hidden="true" />
                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
                  <img
                    src="/philip.jpeg"
                    alt="Portrait of Philip Ajik"
                    className="w-full h-full object-cover object-center"
                    width={288}
                    height={288}
                    fetchPriority="high"
                    loading="eager"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextElementSibling.style.display = "flex";
                    }}
                  />
                  <div
                    className="hidden w-full h-full items-center justify-center bg-[var(--color-accent-bg)] font-mono text-4xl font-bold text-[var(--color-accent)]"
                    aria-hidden="true"
                  >
                    PA
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--color-text-subtle)] font-mono text-xs"
        aria-hidden="true"
      >
        <span className="flex items-center gap-1">
          <Terminal className="w-3 h-3" />
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-1 h-1 bg-[var(--color-accent)] rounded-full"
        />
      </motion.div>
    </section>
  );
}