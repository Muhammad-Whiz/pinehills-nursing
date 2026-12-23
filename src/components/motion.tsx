"use client";

import * as React from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  type Variants,
} from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/* ─── Reveal: opacity + blur + vertical, physically weighted ─── */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  blur = true,
  once = true,
  className,
  duration = 0.9,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  blur?: boolean;
  once?: boolean;
  className?: string;
  duration?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y,
        filter: blur ? "blur(8px)" : "blur(0px)",
      }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-8% 0px -8% 0px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ─── TextReveal: word-by-word cinematic line reveals ─── */
export function TextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.045,
  once = true,
  as = "div",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  as?: "div" | "h1" | "h2" | "h3" | "p" | "span";
}) {
  const words = text.split(" ");
  const MotionTag = motion[as] as typeof motion.div;
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const child: Variants = {
    hidden: { opacity: 0, y: "0.6em", rotateX: -18, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: "0em",
      rotateX: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: EASE },
    },
  };
  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10% 0px" }}
      style={{ perspective: 600 }}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
          <motion.span variants={child} className="inline-block will-change-transform">
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/* ─── LineReveal: clip-path mask reveal for images ─── */
export function ImageReveal({
  children,
  className,
  delay = 0,
  direction = "up",
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
  once?: boolean;
}) {
  const variants: Record<string, Variants> = {
    up: {
      hidden: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.15 },
      visible: { clipPath: "inset(0% 0% 0% 0%)", scale: 1, transition: { duration: 1.2, delay, ease: EASE } },
    },
    left: {
      hidden: { clipPath: "inset(0% 100% 0% 0%)", scale: 1.1 },
      visible: { clipPath: "inset(0% 0% 0% 0%)", scale: 1, transition: { duration: 1.1, delay, ease: EASE } },
    },
    right: {
      hidden: { clipPath: "inset(0% 0% 0% 100%)", scale: 1.1 },
      visible: { clipPath: "inset(0% 0% 0% 0%)", scale: 1, transition: { duration: 1.1, delay, ease: EASE } },
    },
    scale: {
      hidden: { clipPath: "circle(0% at 50% 50%)", scale: 1.2 },
      visible: { clipPath: "circle(140% at 50% 50%)", scale: 1, transition: { duration: 1.3, delay, ease: EASE } },
    },
  };
  return (
    <motion.div
      className={className}
      variants={variants[direction]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10% 0px" }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Parallax wrapper ─── */
export function Parallax({
  children,
  className,
  strength = 40,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [strength, -strength]);
  const smoothY = useSpring(y, { stiffness: 60, damping: 20, mass: 0.8 });
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: smoothY }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

/* ─── Animated counter ─── */
export function Counter({
  value,
  className,
  duration = 1.8,
  formatFn,
}: {
  value: number;
  className?: string;
  duration?: number;
  formatFn?: (v: number) => string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: duration * 1000, bounce: 0 });
  // Initial/no-JS/pre-hydration text must be the real number, not "0" —
  // crawlers and no-JS users never trigger the in-view count-up animation
  // below, so they'd otherwise see a permanently "broken" zero.
  const [display, setDisplay] = React.useState(() =>
    formatFn ? formatFn(value) : Math.round(value).toLocaleString()
  );

  React.useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, value, mv]);

  React.useEffect(() => {
    const unsub = spring.on("change", (v) => {
      setDisplay(formatFn ? formatFn(v) : Math.round(v).toLocaleString());
    });
    return unsub;
  }, [spring, formatFn]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

/* ─── Magnetic button wrapper ─── */
export function Magnetic({
  children,
  className,
  strength = 0.35,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.2 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.2 });

  function onMouseMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set(relX * strength);
    y.set(relY * strength);
  }
  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </motion.div>
  );
}

/* ─── Scroll progress hairline ─── */
export function ScrollProgress({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  return (
    <motion.div
      className={className}
      style={{ scaleX, transformOrigin: "0%" }}
    />
  );
}

/* ─── Marquee ─── */
export function Marquee({
  children,
  className,
  slow = false,
}: {
  children: React.ReactNode;
  className?: string;
  slow?: boolean;
}) {
  return (
    <div className={`overflow-hidden ${className || ""}`}>
      <div className={`flex w-max ${slow ? "animate-marquee-slow" : "animate-marquee"}`}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ─── Section heading with eyebrow ─── */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "text-center mx-auto" : ""} max-w-3xl ${className || ""}`}
    >
      {eyebrow && (
        <Reveal delay={0}>
          <div className="eyebrow mb-5 flex items-center gap-3 text-gold">
            <span className={`h-px w-10 ${align === "center" ? "hidden" : ""}`} aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
        </Reveal>
      )}
      <TextReveal
        text={title}
        className={`display-2 text-balance ${dark ? "text-ivory" : "text-foreground"}`}
        stagger={0.05}
      />
      {description && (
        <Reveal delay={0.25}>
          <p className={`mt-6 max-w-xl text-base leading-relaxed md:text-lg ${align === "center" ? "mx-auto" : ""} ${dark ? "text-sage/80" : "text-muted-foreground"}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
