// src/components/services/ServiceCategories.jsx
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Globe,
  Smartphone,
  Radio,
  Navigation,
  MessageSquare,
  CreditCard,
  Zap,
} from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import AnimatedSection from "../common/AnimatedSection";

const ServiceCategories = () => {
  const categories = [
    {
      title: "Development",
      description:
        "Custom software and application development tailored to your needs",
      services: [
        { name: "Custom Software Development", icon: Code2 },
        { name: "Web Application Development", icon: Globe },
        { name: "Mobile App Development", icon: Smartphone },
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Enterprise Solutions",
      description:
        "Comprehensive business solutions for organizations of all sizes",
      services: [
        { name: "CRM Systems", icon: Database },
        { name: "Dynamic Website Development", icon: Zap },
        { name: "ERP Solutions", icon: CreditCard },
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Integration & Tracking",
      description: "Communication and tracking solutions for modern businesses",
      services: [
        { name: "SMS/WhatsApp Integration", icon: MessageSquare },
        { name: "GPS Tracking Support", icon: Navigation },
        { name: "RFID Attendance Solutions", icon: Radio },
      ],
      color: "from-green-500 to-teal-500",
    },
  ];

  return (
    <section className="py-20 bg-linear-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <SectionTitle
          subtitle="Service Categories"
          title="Our Service Portfolio"
        />

        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16">
          Explore our comprehensive range of IT services organized by category
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category, catIndex) => (
            <AnimatedSection
              key={catIndex}
              animation={{
                initial: { opacity: 0, y: 50 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: catIndex * 0.1, duration: 0.6 },
              }}
            >
              <motion.div
                whileHover={{ y: -10 }}
                className="h-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 border-t-4 border-gradient"
                style={{
                  borderTopColor: category.color.split(" ")[0],
                }}
              >
                {/* Category Header */}
                <div
                  className={`w-12 h-12 rounded-lg bg-linear-to-br ${category.color} flex items-center justify-center mb-6`}
                >
                  <Zap className="w-6 h-6 text-white" />
                </div>

                <h3
                  className={`text-2xl font-bold mb-2 bg-linear-to-r ${category.color} bg-clip-text text-transparent`}
                >
                  {category.title}
                </h3>
                <p className="text-gray-600 mb-8">{category.description}</p>

                {/* Services List */}
                <div className="space-y-4">
                  {category.services.map((service, sIndex) => (
                    <motion.div
                      key={sIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: sIndex * 0.1 }}
                      className="flex items-start gap-3 group cursor-pointer"
                    >
                      <div
                        className={`w-8 h-8 rounded-lg bg-linear-to-br ${category.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
                      >
                        <service.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-gray-700 font-medium group-hover:text-blue-600 transition-colors">
                        {service.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCategories;
