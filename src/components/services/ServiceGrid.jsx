// src/components/services/ServiceGrid.jsx
import { motion } from "framer-motion";
import { services } from "../../data/services";
import SectionTitle from "../common/SectionTitle";
import AnimatedSection from "../common/AnimatedSection";
import { ArrowRight } from "lucide-react";

const ServiceGrid = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle="What We Offer" title="Our Services" />

        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16 text-lg">
          Here are several services offered by our company. We provide
          comprehensive solutions tailored to your business needs.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedSection
              key={service.id}
              animation={{
                initial: { opacity: 0, y: 50 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: index * 0.05, duration: 0.6 },
              }}
            >
              <motion.div
                whileHover={{ y: -15, scale: 1.02 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full"
              >
                {/* Gradient Background on Hover */}
                <div
                  className={`absolute inset-0 bg-linear-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />

                {/* Service Card Content */}
                <div className="p-8 relative z-10 h-full flex flex-col">
                  {/* Icon Circle */}
                  <div
                    className={`w-16 h-16 rounded-full bg-linear-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Service Title */}
                  <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-transparent group-hover:bg-linear-to-r group-hover:from-blue-600 group-hover:to-cyan-600 group-hover:bg-clip-text transition-all duration-300">
                    {service.title}
                  </h3>

                  {/* Service Description */}
                  <p className="text-gray-600 leading-relaxed mb-6 grow">
                    {service.description}
                  </p>

                  {/* Learn More Button */}
                  <motion.button
                    whileHover={{ x: 10 }}
                    className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors group/btn"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>

                {/* Bottom Border Accent */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r ${service.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}
                />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceGrid;
