"use client";

import { motion, useReducedMotion } from "framer-motion";

interface AnimatedHeadingProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export default function AnimatedHeading({ text, className = "", as = "h2" }: AnimatedHeadingProps) {
  const Tag = as;
  const lines = text.split("\n");
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <div key={i} className="overflow-hidden py-0.5">
          <motion.div
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: i * 0.1,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="will-change-transform"
          >
            {line}
          </motion.div>
        </div>
      ))}
    </Tag>
  );
}
