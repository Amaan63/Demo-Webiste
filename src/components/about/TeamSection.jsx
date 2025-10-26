// src/components/about/TeamSection.jsx
import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";
import { teamMembers } from "../../data/team";
import SectionTitle from "../common/SectionTitle";
import AnimatedSection from "../common/AnimatedSection";

const TeamSection = () => {
  return (
    <section className="py-20 bg-linear-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle="Our Team" title="Meet Our Talented Team" />

        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16">
          We are a passionate team of professionals dedicated to delivering
          exceptional IT solutions and services to our clients worldwide.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <AnimatedSection
              key={member.id}
              animation={{
                initial: { opacity: 0, y: 50 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: index * 0.1, duration: 0.6 },
              }}
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                className="h-full bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
              >
                {/* Image  */}
                <div
                  className={`aspect-4/3 bg-linear-to-br ${member.color} flex items-center justify-center text-white relative overflow-hidden`}
                >
                  {/* ✅ Conditionally render image or initials */}
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      onError={() => setImageError(true)} // mark error if image fails
                      className="absolute inset-0 w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 bg-white"
                    />
                  ) : (
                    // Fallback initials if image missing or failed
                    <div className="relative z-10 text-center">
                      <div className="text-4xl font-bold">
                        {member.name.charAt(0)}
                      </div>
                    </div>
                  )}

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-black transition-opacity" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-sm font-semibold bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {member.bio}
                  </p>

                  {/* Social Links */}
                  <div className="flex gap-3 justify-center">
                    <motion.button
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-9 h-9 rounded-lg bg-linear-to-br from-blue-500 to-cyan-500 text-white flex items-center justify-center hover:shadow-lg transition-all"
                    >
                      <Mail className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-9 h-9 rounded-lg bg-linear-to-br from-blue-600 to-blue-800 text-white flex items-center justify-center hover:shadow-lg transition-all"
                    >
                      <Linkedin className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-9 h-9 rounded-lg bg-gray-800 text-white flex items-center justify-center hover:shadow-lg transition-all"
                    >
                      <Github className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
