"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { ensureGsapScrollTrigger, gsap } from "@/lib/gsap-client";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function LandingNav({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <header className="lp-nav">{children}</header>;
  }
  return (
    <motion.header
      className="lp-nav"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
    >
      {children}
    </motion.header>
  );
}

export function HeroStagger({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: 0.08, delayChildren: 0.06 },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function HeroItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 22 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EASE_OUT },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function HeroVisual({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: EASE_OUT }}
    >
      <motion.div
        className="lp-hero-float"
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 5.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) {
      return;
    }
    const node = ref.current;
    if (!node) {
      return;
    }
    ensureGsapScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.set(node, { opacity: 0, y });
      gsap.to(node, {
        opacity: 1,
        y: 0,
        duration: 0.95,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: node,
          start: "top 86%",
          toggleActions: "play none none none",
          once: true,
        },
      });
    }, node);

    return () => ctx.revert();
  }, [reduce, delay, y]);

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function StaggerGrid({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) {
      return;
    }
    const node = ref.current;
    if (!node) {
      return;
    }
    const items = node.querySelectorAll(":scope > .lp-stagger-item");
    if (!items.length) {
      return;
    }
    ensureGsapScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.set(items, { opacity: 0, y: 22 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: node,
          start: "top 84%",
          once: true,
        },
      });
    }, node);

    return () => ctx.revert();
  }, [reduce]);

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`lp-stagger-item ${className}`.trim()}>{children}</div>;
}
