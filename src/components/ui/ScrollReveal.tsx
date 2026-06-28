"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  variants: any;
  className?: string;
  delay?: number;
}

export default function ScrollReveal({ children, variants, className = "", delay = 0 }: ScrollRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const shouldReduce = useReducedMotion();

  // If user requests reduced motion, show content instantly with no transitions or offsets
  const reducedVariants = {
    hidden: { opacity: 1, y: 0, x: 0, scale: 1 },
    visible: { opacity: 1, y: 0, x: 0, scale: 1 }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={shouldReduce ? reducedVariants : variants}
      className={className}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </motion.div>
  );
}
