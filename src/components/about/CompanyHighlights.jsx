// src/components/about/CompanyHighlights.jsx
import { motion } from "framer-motion";
import { Award, Zap, Users, Globe } from "lucide-react";
import AnimatedSection from "../common/AnimatedSection";

const CompanyHighlights = () => {
  const highlights = [
    {
      icon: Award,
      title: "Quality Assured",
      description:
        "We guarantee Quality, Excellence, and Virtue in all our deliverables",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Zap,
      title: "Leading Solutions",
      description:
        "Outstanding in ICT Consulting, Project Management, and Web Security",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Users,
      title: "Client Focused",
      description:
        "Serving clients relentlessly with total dedication and commitment",
      color: "from-green-500 to-teal-500",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description:
        "Providing services to major organizations worldwide since establishment",
      color: "from-orange-500 to-red-500",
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
            Why Choose Robonic Infotech?
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((highlight, index) => (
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
                  className={`w-16 h-16 rounded-full bg-linear-to-br ${highlight.color} flex items-center justify-center mx-auto mb-6 shadow-lg`}
                >
                  <highlight.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {highlight.description}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyHighlights;
