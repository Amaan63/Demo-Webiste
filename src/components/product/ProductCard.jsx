// src/components/products/ProductCard.jsx
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import AnimatedSection from "../common/AnimatedSection";

const ProductCard = ({ product, index, onShowDetails }) => {
  const isEven = index % 2 === 0;

  return (
    <AnimatedSection
      animation={{
        initial: { opacity: 0, y: 50 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: index * 0.1, duration: 0.6 },
      }}
      className="mb-20"
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className={isEven ? "order-1" : "order-2"}
        >
          <div
            className={`bg-linear-to-br ${product.color} rounded-2xl p-8 shadow-2xl min-h-96 flex items-center justify-center`}
          >
            <div className="text-center">
              <div className="text-9xl mb-6">{product.icon}</div>
              <h3 className="text-3xl font-bold text-white mb-2">
                {product.name}
              </h3>
              <p className="text-blue-100">{product.tagline}</p>
            </div>
          </div>
        </motion.div>

        {/* Content Section */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className={isEven ? "order-2" : "order-1"}
        >
          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={`inline-block px-4 py-2 rounded-full bg-linear-to-br ${product.color} text-white font-semibold mb-4 text-sm`}
          >
            {product.shortName}
          </motion.span>

          {/* Title */}
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 bg-linear-to-br ${product.color} bg-clip-text text-transparent`}
          >
            {product.name}
          </h2>

          {/* Description */}
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            {product.fullDescription}
          </p>

          {/* Benefits */}
          <div className="mb-8">
            <h4 className="font-bold text-gray-800 mb-4">Key Benefits:</h4>
            <div className="space-y-3">
              {product.benefits.map((benefit, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div
                    className={`w-6 h-6 rounded-full bg-linear-to-br ${product.color} flex items-center justify-center shrink-0`}
                  >
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h4 className="font-bold text-gray-800 mb-4">Features:</h4>
            <div className="grid grid-cols-2 gap-3">
              {product.features.slice(0, 6).map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-center gap-2"
                >
                  <span
                    className={`w-2 h-2 rounded-full bg-linear-to-br ${product.color}`}
                  />
                  <span className="text-sm text-gray-600">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={product.demoUrl}
              className={`px-6 py-3 rounded-lg font-semibold text-white bg-linear-to-br ${product.color} hover:shadow-lg transition-all inline-flex items-center gap-2`}
            >
              Schedule Demo
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onShowDetails(product)}
              className="px-6 py-3 rounded-lg font-semibold text-gray-800 border-2 border-gray-300 hover:border-gray-400 transition-all"
            >
              View All Features
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
};

export default ProductCard;
