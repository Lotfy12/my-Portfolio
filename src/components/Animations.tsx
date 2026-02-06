"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const FadeIn = ({ children, delay = 0, className, style }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay, ease: "easeOut" }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

export const ScaleIn = ({ children, delay = 0, className, style }: Props) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

export const StaggerContainer = ({ children, className, style }: Props) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-50px" }}
    variants={{
      visible: { transition: { staggerChildren: 0.1 } },
    }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className, style }: Props) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 },
    }}
    transition={{ duration: 0.5 }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);
