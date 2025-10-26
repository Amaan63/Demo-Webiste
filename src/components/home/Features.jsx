// src/components/home/Features.jsx
import { motion } from 'framer-motion';
import { CheckCircle2, Smartphone, Shield, Link2 } from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';

const Features = () => {
  const features = [
    {
      icon: CheckCircle2,
      title: "Truly Integrated",
      description: "Seamless integration across platforms ensures a unified productive workflow.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Smartphone,
      title: "Mobile Accessibility",
      description: "Access applications anywhere with our mobile-friendly solutions for professionals.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Shield,
      title: "Built-in Compliance",
      description: "Built-in compliance features help meet industry standards and regulations.",
      gradient: "from-green-500 to-teal-500"
    },
    {
      icon: Link2,
      title: "Integrations",
      description: "Easily connect with existing tools and software, allowing for a customized approach that fits your unique business environment.",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Best IT Solutions
            </h2>
            <p className="text-xl text-gray-600 mb-2">An Innovative IT Solutions Agency</p>
            <p className="text-gray-500 max-w-3xl mx-auto">
              We transform your ideas into powerful web and app solutions, partnering with you from concept to code for exceptional results.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <AnimatedSection
              key={index}
              animation={{
                initial: { opacity: 0, y: 50 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: index * 0.1, duration: 0.6 }
              }}
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full"
              >
                <div className={`w-16 h-16 rounded-xl bg-linear-to-br ${feature.gradient} flex items-center justify-center mb-6`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;