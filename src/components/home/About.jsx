// src/components/home/About.jsx
import { motion } from "framer-motion";
import { Target, Award, Users, TrendingUp } from "lucide-react";
import AnimatedSection from "../common/AnimatedSection";
import SectionTitle from "../common/SectionTitle";

const About = () => {
  const highlights = [
    { icon: Target, text: "IT Infrastructure Development" },
    { icon: Award, text: "School-College & Universities IT Solution" },
    { icon: Users, text: "ERP Solution for SME & Corporate" },
    { icon: TrendingUp, text: "Custom Software Development" },
  ];

  return (
    <section className="py-20 bg-linear-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle="Who We Are" title="About Robonic Infotech" />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <AnimatedSection
            animation={{
              initial: { opacity: 0, x: -50 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.8 },
            }}
          >
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Robonic Infotech an India based R&D - IT Solutions B2B Company,
                provides full-spectrum leading-edge solutions to our clients,
                including IT Infrastructure Development, School-College &
                Universities IT Solution Our goal is to serve our customers with
                the utmost integrity and competence.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                ERP Solution for SME & Giant Corporate Sector, Custom Software
                Development, Life-Cycle Support, Web Services to major
                Organizations worldwide. We guarantee Quality, Excellence and
                Virtue in delivery of Web Services.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                As outstanding Software R&D Company, we rank in provision of:
                ICT Consulting, Project Management, Application Design and
                Development Web Security.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                {highlights.map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-md"
                  >
                    <div className="w-10 h-10 rounded-lg bg-linear-to-br from-blue-500 to-cyan-500 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">
                      {item.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Right Content - Image Placeholder */}
          <AnimatedSection
            animation={{
              initial: { opacity: 0, x: 50 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.8, delay: 0.2 },
            }}
          >
            <div className="relative">
              {/* Floating animated image container */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="rounded-2xl overflow-hidden shadow-2xl"
              >
                {/* Full-width image */}
                <img
                  src="/images/about.png"
                  alt="Robonic IT Experience"
                  className="w-full h-auto object-cover rounded-2xl"
                />

                {/* --- Commented out the 13+ Years box --- */}
                {/*
    <div className="bg-linear-to-br from-blue-600 to-cyan-600 rounded-2xl p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-center gap-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 md:p-8 text-center md:text-left">
        <h3 className="text-3xl font-bold text-white mb-2">13+ Years</h3>
        <p className="text-blue-100 text-lg">Of Excellence in IT Solutions</p>
      </div>
    </div>
    */}
              </motion.div>

              {/* Decorative Elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-6 -right-6 w-24 h-24 bg-cyan-400/20 rounded-full blur-xl"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-400/20 rounded-full blur-xl"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;
