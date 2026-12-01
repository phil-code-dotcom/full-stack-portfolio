import { forwardRef } from "react";

export const SectionLabel = forwardRef(
  function SectionLabel({ children, className = "", ...props }, ref) {
    return (
      <span
        ref={ref}
        className={`font-mono text-xs text-[var(--color-text-subtle)] uppercase tracking-wider ${className}`}
        {...props}
      >
        // {children}
      </span>
    );
  }
);

SectionLabel.displayName = "SectionLabel";