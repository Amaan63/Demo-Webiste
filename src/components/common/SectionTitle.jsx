// src/components/common/SectionTitle.jsx
import { motion } from "framer-motion";

const SectionTitle = ({
  title,
  subtitle,
  align = "center",
  gradient = "from-blue-600 to-cyan-600",
}) => {
  return (
    <div
      className={`mb-12 ${
        align === "center"
          ? "text-center"
          : align === "left"
          ? "text-left"
          : "text-right"
      }`}
    >
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-blue-600 font-semibold mb-2 uppercase tracking-wider text-sm"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`text-3xl md:text-4xl lg:text-5xl font-bold bg-linear-to-r ${gradient} bg-clip-text text-transparent`}
      >
        {title}
      </motion.h2>
    </div>
  );
};

export default SectionTitle;
