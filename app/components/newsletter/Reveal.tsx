"use client";

import { useEffect, useRef } from "react";

export default function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.dataset.ready = "true";
      element.dataset.visible = "true";
      return;
    }

    const bounds = element.getBoundingClientRect();
    if (bounds.top > window.innerHeight) element.dataset.ready = "true";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.visible = "true";
        observer.unobserve(element);
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={["newsletter-reveal", className].filter(Boolean).join(" ")}
      data-delay={delay}
      data-visible="false"
      data-ready="false"
    >
      {children}
    </div>
  );
}
