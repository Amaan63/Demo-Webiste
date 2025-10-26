// src/components/common/Card.jsx
import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = "", 
  hover = true,
  gradient = false,
  ...props 
}) => {
  const baseStyles = "bg-white rounded-2xl shadow-lg transition-all duration-300";
  const hoverStyles = hover ? "hover:shadow-2xl" : "";
  const gradientStyles = gradient ? "bg-gradient-to-br from-white to-blue-50" : "";

  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      className={`${baseStyles} ${hoverStyles} ${gradientStyles} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;