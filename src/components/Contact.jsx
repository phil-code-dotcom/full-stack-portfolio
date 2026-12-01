import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, ExternalLink, MessageSquare, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/profile";
import { socials } from "../data/socials";
import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./Reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState("idle");

  const handleEmailCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("submitting");

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch("https://formspree.io/f/your-form-id", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setFormStatus("success");
        e.target.reset();
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  };

  const emailSocial = socials.find((s) => s.isEmail);
  const otherSocials = socials.filter((s) => !s.isEmail);

  return (
    <section
      id="contact"
      className="section bg-[var(--color-bg-elevated)]/50"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <Reveal delay={0.1}>
          <SectionLabel>contact</SectionLabel>
        </Reveal>

        <Reveal delay={0.2}>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] mb-3"
          >
            Let&apos;s Talk
          </h2>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="text-[var(--color-text-muted)] mb-10 max-w-2xl">
            I'm open to full-time opportunities, freelance projects, and interesting
            conversations about building great products.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12">
          <Reveal delay={0.4}>
            <div className="space-y-8">
              <div className="p-6 card">
                <h3 className="text-lg font-semibold text-[var(--color-text)] mb-4 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-[var(--color-accent)]" aria-hidden="true" />
                  Email
                </h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="btn-primary flex-1 justify-center"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Send Email
                  </a>
                  <button
                    onClick={handleEmailCopy}
                    className="btn-secondary flex-1 justify-center gap-2"
                    aria-label={copied ? "Copied to clipboard" : "Copy email address"}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[var(--color-success)]" aria-hidden="true" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-3 text-sm text-[var(--color-text-muted)] font-mono break-all">
                  {profile.email}
                </p>
              </div>

              <div className="p-6 card">
                <h3 className="text-lg font-semibold text-[var(--color-text)] mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[var(--color-accent)]" aria-hidden="true" />
                  Social
                </h3>
                <div className="flex flex-wrap gap-3">
                  {otherSocials.map((social) => (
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
              </div>

              <div className="p-6 card">
                <h3 className="text-lg font-semibold text-[var(--color-text)] mb-4 flex items-center gap-2">
                  <ExternalLink className="w-5 h-5 text-[var(--color-accent)]" aria-hidden="true" />
                  Links
                </h3>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://github.com/phil-code-dotcom"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary gap-2"
                  >
                    <FaGithub className="w-4 h-4" aria-hidden="true" />
                    GitHub
                  </a>
                  <a
                    href="https://linkedin.com/in/philipajik"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary gap-2"
                  >
                    <FaLinkedin className="w-4 h-4" aria-hidden="true" />
                    LinkedIn
                  </a>
                  {profile.resumeUrl && (
                    <a
                      href={profile.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary gap-2"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      Resume
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.5}>
            <form onSubmit={handleSubmit} className="card p-6 space-y-6" noValidate>
              <h3 className="text-lg font-semibold text-[var(--color-text)]">
                Or send a message directly
              </h3>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[var(--color-text)] mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="input"
                    placeholder="Your name"
                    required
                    autoComplete="name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[var(--color-text)] mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="input"
                    placeholder="your@email.com"
                    required
                    autoComplete="email"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[var(--color-text)] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="input resize-y min-h-[120px]"
                    placeholder="What's on your mind?"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={formStatus === "submitting"}
                className="btn-primary w-full sm:w-auto"
              >
                {formStatus === "submitting" ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      aria-hidden="true"
                    />
                    Sending...
                  </>
                ) : formStatus === "success" ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>

              {formStatus === "error" && (
                <p className="text-sm text-[var(--color-error)] text-center">
                  Something went wrong. Please try emailing me directly.
                </p>
              )}

              <p className="text-xs text-[var(--color-text-subtle)] text-center">
                Form powered by Formspree. No backend required.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}