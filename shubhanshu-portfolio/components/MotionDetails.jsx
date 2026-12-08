"use client";
import { useEffect } from "react";

export default function MotionDetails() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          if (!preference.matches)
            target.animate(
              [
                { opacity: 0.15, transform: "translateY(16px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" },
            );
          observer.unobserve(target);
        }
      },
      { threshold: 0.08 },
    );
    document
      .querySelectorAll(
        ".chapter h2,.split > div,.profile-surface,.toolkit,.project,.rail,.activity-card,#contact form",
      )
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
