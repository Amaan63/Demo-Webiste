// src/components/services/ServiceBenefits.jsx
import { motion } from "framer-motion";
import { Zap, Shield, Users, Headphones } from "lucide-react";
import AnimatedSection from "../common/AnimatedSection";

const ServiceBenefits = () => {
  const benefits = [
    {
      icon: Zap,
      title: "Fast Implementation",
      description:
        "Quick deployment and faster time to market for your solutions",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Shield,
      title: "Secure Solutions",
      description:
        "Enterprise-grade security and compliance with industry standards",
      color: "from-red-500 to-pink-500",
    },
    {
      icon: Users,
      title: "Expert Team",
      description:
        "Experienced developers with expertise in latest technologies",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Continuous support and maintenance for all our services",
      color: "from-green-500 to-teal-500",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"
          >
            Why Choose Our Services?
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <AnimatedSection
              key={index}
              animation={{
                initial: { opacity: 0, scale: 0.8 },
                animate: { opacity: 1, scale: 1 },
                transition: { delay: index * 0.1, duration: 0.6 },
              }}
            >
              <motion.div
                whileHover={{ y: -10 }}
                className="text-center p-8 rounded-2xl bg-linear-to-br from-gray-50 to-gray-100 shadow-lg hover:shadow-2xl transition-all"
              >
                <div
                  className={`w-16 h-16 rounded-full bg-linear-to-br ${benefit.color} flex items-center justify-center mx-auto mb-6 shadow-lg`}
                >
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceBenefits;
