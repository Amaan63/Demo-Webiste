// src/components/home/Blogs.jsx
import { motion } from 'framer-motion';
import { Calendar, MessageCircle, Eye } from 'lucide-react';
import { blogs } from '../../data/blogs';
import SectionTitle from '../common/SectionTitle';
import AnimatedSection from '../common/AnimatedSection';

const Blogs = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <SectionTitle 
          subtitle="Our Blog"
          title="Latest Blogs"
        />

        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16">
          Take a Look at some of our latest Blogs
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <AnimatedSection
              key={blog.id}
              animation={{
                initial: { opacity: 0, y: 50 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: index * 0.1, duration: 0.6 }
              }}
            >
              <motion.article
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Image Placeholder */}
                <div className="relative h-56 bg-linear-to-br from-blue-400 via-cyan-400 to-blue-600 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-white text-xl font-bold">
                    Blog Image
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{blog.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>({blog.comments})</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>({blog.views})</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-gray-800 hover:text-blue-600 transition-colors">
                    {blog.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    {blog.excerpt}
                  </p>

                  <motion.button
                    whileHover={{ x: 5 }}
                    className="text-blue-600 font-semibold hover:text-blue-700 transition-colors flex items-center gap-2"
                  >
                    Read More →
                  </motion.button>
                </div>
              </motion.article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;