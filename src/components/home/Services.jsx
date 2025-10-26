// src/components/home/Services.jsx
import { motion } from 'framer-motion';
import { services } from '../../data/services';
import SectionTitle from '../common/SectionTitle';
import AnimatedSection from '../common/AnimatedSection';

const Services = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle 
          subtitle="What We Offer"
          title="Our Services"
        />

        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16">
          Here are several services offered by our company.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedSection
              key={service.id}
              animation={{
                initial: { opacity: 0, y: 50 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: index * 0.05, duration: 0.6 }
              }}
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative bg-linear-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-gray-100 overflow-hidden"
              >
                {/* Background Gradient on Hover */}
                <div className={`absolute inset-0 bg-linear-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-xl bg-linear-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4 text-gray-800 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Decorative Element */}
                <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-linear-to-br ${service.color} rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-2xl`} />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;