"use client";
import { motion } from "motion/react";
import StarRule from "./StarRule";

// Position across the title (%), length (rem), delay (s).
const DRIPS = [
  [4, 2.2, 0.5],
  [16, 4.4, 0.75],
  [29, 1.5, 0.6],
  [43, 3.4, 0.9],
  [59, 5.4, 0.7],
];

export default function SectionTitle({
  children,
  eyebrow,
  as: Tag = "h2",
  align = "left",
  size = "text-[clamp(4rem,11vw,10rem)]",
  rule = true,
}) {
  const centered = align === "center";

  return (
    <div className={`flex flex-col ${centered ? "items-center text-center" : "items-start"}`}>
      {eyebrow && <p className="label mb-2 text-chrome">{eyebrow}</p>}
      <motion.div
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.4 }}
        className="relative"
      >
        <div className="overflow-hidden">
          <motion.div
            variants={{ hidden: { y: "102%" }, shown: { y: 0 } }}
            transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <Tag className={`title-tall ${size}`}>{children}</Tag>
          </motion.div>
        </div>
        <div className="drips" aria-hidden="true">
          {DRIPS.map(([left, length, delay]) => (
            <motion.i
              key={left}
              style={{ left: `${left}%`, height: `${length}rem` }}
              variants={{ hidden: { scaleY: 0 }, shown: { scaleY: 1 } }}
              transition={{ duration: 2.6, delay, ease: [0.3, 0, 0.2, 1] }}
            />
          ))}
        </div>
      </motion.div>
      {rule && <StarRule className={`mt-10 ${centered ? "" : "ml-[12%]"}`} />}
    </div>
  );
}
