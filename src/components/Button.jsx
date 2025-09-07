import React from "react";
import { motion } from "framer-motion";

export const Button = ({ children, className = "", ...props }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300 }}
      {...props}
      className={`px-4 py-2 rounded-xl font-medium shadow-md ${className}`}
    >
      {children}
    </motion.button>
  );
};
