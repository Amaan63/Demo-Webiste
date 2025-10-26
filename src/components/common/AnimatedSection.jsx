// src/components/common/AnimatedSection.jsx
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const AnimatedSection = ({ children, className = "", animation }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={animation?.initial || { opacity: 0, y: 50 }}
      animate={isInView ? (animation?.animate || { opacity: 1, y: 0 }) : {}}
      transition={animation?.transition || { duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;