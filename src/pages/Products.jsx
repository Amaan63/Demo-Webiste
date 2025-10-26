// src/pages/Products.jsx - COMPLETE SINGLE PAGE
import { motion } from "framer-motion";
import { products } from "../data/product";
import SectionTitle from "../components/common/SectionTitle";
import ProductCard from "../components/product/ProductCard";
import ProductModal from "../components/product/ProductModal";
import AnimatedSection from "../components/common/AnimatedSection";
import { useState } from "react";

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleShowDetails = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-linear-to-br from-blue-600 via-cyan-600 to-blue-800 pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute -top-1/2 -left-1/2 w-full h-full bg-blue-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [90, 0, 90],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-cyan-500/20 rounded-full blur-3xl"
          />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our Products
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Enterprise solutions designed to streamline your business
              operations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Section - ALL ON ONE PAGE */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Our Product Suite"
            title="Complete Business Solutions"
          />

          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-20 text-lg">
            Explore our comprehensive range of innovative products designed to
            solve your business challenges
          </p>

          {/* All Products */}
          <div>
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onShowDetails={handleShowDetails}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-linear-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Quick Comparison"
            title="Choose Your Solution"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <AnimatedSection
                key={product.id}
                animation={{
                  initial: { opacity: 0, y: 50 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: index * 0.1, duration: 0.6 },
                }}
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.05 }}
                  className={`bg-linear-to-br ${product.color} rounded-xl p-6 text-white cursor-pointer shadow-lg hover:shadow-2xl transition-all`}
                  onClick={() => handleShowDetails(product)}
                >
                  <div className="text-5xl mb-4">{product.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                  <p className="opacity-90 mb-4">{product.shortName}</p>
                  <p className="text-sm opacity-75 mb-4">
                    {product.description}
                  </p>
                  <button className="px-4 py-2 rounded-lg font-semibold text-white bg-white/20 hover:bg-white/30 transition-colors w-full">
                    View Details
                  </button>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Products Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Why Choose Us"
            title="Trusted by Businesses Worldwide"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Reliability",
                desc: "Enterprise-grade solutions trusted by thousands of businesses",
              },
              {
                title: "Support",
                desc: "24/7 customer support and dedicated implementation team",
              },
              {
                title: "Innovation",
                desc: "Continuous updates with latest technology and features",
              },
              {
                title: "Scalability",
                desc: "Grow your business with our scalable solutions",
              },
            ].map((item, index) => (
              <AnimatedSection
                key={index}
                animation={{
                  initial: { opacity: 0, scale: 0.8 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { delay: index * 0.1, duration: 0.6 },
                }}
              >
                <motion.div
                  whileHover={{ y: -5 }}
                  className="text-center p-6 bg-gray-50 rounded-xl"
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-linear-to-br from-blue-600 to-cyan-600">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Schedule a personalized demo with our team to see how our products
              can help your organization succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/contact"
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:shadow-xl transition-all"
              >
                Schedule Demo
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/contact"
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-all"
              >
                Contact Sales
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Details Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default Products;
