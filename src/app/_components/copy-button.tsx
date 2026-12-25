"use client";

import { ReactNode, useState } from "react";

export const CopyButton = ({
  text,
  children,
  className,
  label,
}: {
  text: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) => {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      // Paths are copied as full links, so they work when pasted elsewhere
      await navigator.clipboard.writeText(
        text.startsWith("/") ? window.location.origin + text : text,
      );
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
    setTimeout(() => setStatus(""), 1500);
  };

  return (
    <button type="button" onClick={copy} className={className} aria-label={label}>
      <span aria-live="polite">{status || children}</span>
    </button>
  );
};
