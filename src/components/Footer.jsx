import { motion } from "framer-motion";
import { Heart, Code2 } from "lucide-react";
import { profile } from "../data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-elevated)]/50" role="contentinfo">
      <div className="container py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm text-[var(--color-text-muted)]"
          >
            © {currentYear} {profile.name}. Built with
            <Code2 className="inline w-4 h-4 mx-1 text-[var(--color-accent)]" aria-hidden="true" />
            React, Vite & Tailwind. Deployed on Vercel.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-[var(--color-text-muted)] flex items-center gap-1"
          >
            Made with
            <Heart className="w-4 h-4 text-[var(--color-error)]" aria-hidden="true" />
            by Philip Ajik
          </motion.p>
        </div>
      </div>
    </footer>
  );
}