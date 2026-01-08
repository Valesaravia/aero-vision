"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function Section({ children }: { children: ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="w-full"
    >
      {children}
    </motion.section>
  );
}


