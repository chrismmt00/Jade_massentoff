"use client";
import { motion } from "motion/react";

const directions = {
  up: { y: 44 },
  down: { y: -44 },
  left: { x: -44 },
  right: { x: 44 },
  none: {},
};

export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
