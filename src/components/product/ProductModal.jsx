// src/components/products/ProductModal.jsx
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const ProductModal = ({ product, isOpen, onClose }) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div
              className={`bg-linear-to-br ${product.color} text-white p-8 relative`}
            >
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-4 mb-4">
                <div className="text-6xl">{product.icon}</div>
                <div>
                  <h2 className="text-3xl font-bold">{product.name}</h2>
                  <p className="text-blue-100">{product.tagline}</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Full Description */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  About {product.name}
                </h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {product.fullDescription}
                </p>
              </div>

              {/* All Features */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  All Features
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {product.features.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-center gap-3 bg-gray-50 p-4 rounded-lg"
                    >
                      <div
                        className={`w-2 h-2 rounded-full bg-linear-to-br ${product.color} shrink-0`}
                      />
                      <span className="text-gray-700">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Key Benefits
                </h3>
                <div className="space-y-3">
                  {product.benefits.map((benefit, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div
                        className={`w-6 h-6 rounded-full bg-linear-to-br ${product.color} flex items-center justify-center shrink-0`}
                      >
                        <span className="text-white font-bold text-sm">✓</span>
                      </div>
                      <span className="text-gray-700 font-medium">
                        {benefit}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex gap-4 pt-4 border-t">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="/contact"
                  className={`flex-1 px-6 py-3 rounded-lg font-semibold text-white bg-linear-to-br ${product.color} hover:shadow-lg transition-all text-center`}
                >
                  Get Started
                </motion.a>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="flex-1 px-6 py-3 rounded-lg font-semibold text-gray-800 border-2 border-gray-300 hover:border-gray-400 transition-all"
                >
                  Close
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;
