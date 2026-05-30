"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};

export function BentoAnimationWrapper({ tiles }: { tiles: ReactNode[] }) {
  return (
    <motion.div
      className="grid grid-cols-12 gap-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {tiles.map((tile, i) => (
        <motion.div key={i} variants={itemVariants} style={{ display: "contents" }}>
          {tile}
        </motion.div>
      ))}
    </motion.div>
  );
}
