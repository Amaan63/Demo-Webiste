// src/components/about/CompanyOverview.jsx
import { motion } from "framer-motion";
import { Target, Lightbulb, Award } from "lucide-react";
import AnimatedSection from "../common/AnimatedSection";
import SectionTitle from "../common/SectionTitle";

const CompanyOverview = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle="Who We Are" title="About Robonic Infotech" />

        {/* Main Description */}
        <AnimatedSection className="mb-16">
          <div className="max-w-4xl mx-auto bg-linear-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-12 border border-blue-100">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Robonic Infotech is an India-based R&D - IT Solutions B2B Company,
              providing full-spectrum leading-edge solutions to our clients. We
              specialize in IT Infrastructure Development, School-College &
              Universities IT Solutions, ERP Solutions for SME & Giant Corporate
              Sectors, Custom Software Development, Life-Cycle Support, and Web
              Services to major organizations worldwide.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              We guarantee Quality, Excellence, and Virtue in the delivery of
              Web Services. Our goal is to serve our customers with the utmost
              integrity and competence. As an outstanding Software R&D Company,
              we rank among the best in provision of ICT Consulting, Project
              Management, Application Design and Development, and Web Security.
            </p>
          </div>
        </AnimatedSection>

        {/* Mission, Vision, Values Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Mission */}
          <AnimatedSection
            animation={{
              initial: { opacity: 0, y: 50 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0, duration: 0.6 },
            }}
          >
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-linear-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-l-4 border-blue-600 shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="w-12 h-12 rounded-lg bg-linear-to-br from-blue-600 to-cyan-600 flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-700 leading-relaxed">
                To serve all our clients relentlessly with total dedication and
                commitment. We exceed client expectations by going beyond
                software to provide the best Web solutions that transform data
                into knowledge, enabling them to solve their problems
                effectively.
              </p>
            </motion.div>
          </AnimatedSection>

          {/* Vision */}
          <AnimatedSection
            animation={{
              initial: { opacity: 0, y: 50 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.1, duration: 0.6 },
            }}
          >
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-linear-to-br from-purple-50 to-pink-100 rounded-2xl p-8 border-l-4 border-purple-600 shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="w-12 h-12 rounded-lg bg-linear-to-br from-purple-600 to-pink-600 flex items-center justify-center mb-6">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-700 leading-relaxed">
                To be a leading Web Solution Company in the IT sector and
                progress in our current market position. We believe that
                customer growth is our growth. We commit to helping our
                customers achieve their business goals with accuracy and best
                quality, striving to be known as the reliable, innovative, and
                user-friendly software service provider in the IT industry.
              </p>
            </motion.div>
          </AnimatedSection>

          {/* Values */}
          <AnimatedSection
            animation={{
              initial: { opacity: 0, y: 50 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.2, duration: 0.6 },
            }}
          >
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-linear-to-br from-green-50 to-teal-100 rounded-2xl p-8 border-l-4 border-green-600 shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="w-12 h-12 rounded-lg bg-linear-to-br from-green-600 to-teal-600 flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Our Values
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-green-600 rounded-full" />
                  <span>Quality & Excellence</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-green-600 rounded-full" />
                  <span>Integrity & Competence</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-green-600 rounded-full" />
                  <span>Innovation & Excellence</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-green-600 rounded-full" />
                  <span>Customer-Centric Approach</span>
                </li>
              </ul>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default CompanyOverview;
