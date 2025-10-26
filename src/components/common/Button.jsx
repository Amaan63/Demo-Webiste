// src/components/common/Button.jsx
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Button = ({ 
  children, 
  variant = "primary", 
  size = "md", 
  icon = false,
  className = "",
  onClick,
  ...props 
}) => {
  const baseStyles = "font-semibold rounded-lg transition-all duration-300 flex items-center gap-2 justify-center";
  
  const variants = {
    primary: "bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:shadow-xl hover:shadow-blue-500/50 hover:scale-105",
    secondary: "bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50",
    outline: "border-2 border-white text-white hover:bg-white hover:text-blue-600"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
      {icon && <ArrowRight className="w-5 h-5" />}
    </motion.button>
  );
};

export default Button;