// // src/pages/ContactUs.jsx
// import { motion } from 'framer-motion';
// import { Mail, Phone, MapPin, Send } from 'lucide-react';
// import { useState } from 'react';
// import SectionTitle from '../components/common/SectionTitle';
// import AnimatedSection from '../components/common/AnimatedSection';
// import Button from '../components/common/Button';

// const ContactUs = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     subject: '',
//     message: ''
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Form submitted:', formData);
//     // Add your form submission logic here
//   };

//   return (
//     <div className="min-h-screen py-20 bg-linear-to-br from-gray-50 to-blue-50">
//       <div className="container mx-auto px-4">
//         <SectionTitle
//           subtitle="Get In Touch"
//           title="Contact Us"
//         />

//         <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
//           {/* Contact Information */}
//           <AnimatedSection
//             animation={{
//               initial: { opacity: 0, x: -50 },
//               animate: { opacity: 1, x: 0 },
//               transition: { duration: 0.8 }
//             }}
//           >
//             <div className="space-y-8">
//               <div>
//                 <h3 className="text-2xl font-bold mb-6 text-gray-800">Let's Talk</h3>
//                 <p className="text-gray-600 leading-relaxed mb-8">
//                   We'd love to hear from you! Whether you have a question about our services,
//                   need a custom solution, or just want to say hello, our team is ready to answer
//                   all your questions.
//                 </p>
//               </div>

//               <motion.div
//                 whileHover={{ x: 10 }}
//                 className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-lg"
//               >
//                 <div className="w-12 h-12 rounded-lg bg-linear-to-br from-blue-600 to-cyan-600 flex items-center justify-center shrink-0">
//                   <MapPin className="w-6 h-6 text-white" />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-2">Address</h4>
//                   <p className="text-gray-600">
//                     102, Elecon Arcade, First Floor, Opp Marol Metro Station,
//                     Marol, Andheri East, Mumbai-400 059.
//                   </p>
//                 </div>
//               </motion.div>

//               <motion.div
//                 whileHover={{ x: 10 }}
//                 className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-lg"
//               >
//                 <div className="w-12 h-12 rounded-lg bg-linear-to-br from-purple-600 to-pink-600 flex items-center justify-center shrink-0">
//                   <Phone className="w-6 h-6 text-white" />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-2">Phone</h4>
//                   <a href="tel:+919870786783" className="text-blue-600 hover:text-blue-700">
//                     +91 9870786783
//                   </a>
//                 </div>
//               </motion.div>

//               <motion.div
//                 whileHover={{ x: 10 }}
//                 className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-lg"
//               >
//                 <div className="w-12 h-12 rounded-lg bg-linear-to-br from-green-600 to-teal-600 flex items-center justify-center shrink-0">
//                   <Mail className="w-6 h-6 text-white" />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-2">Email</h4>
//                   <a href="mailto:purna@robonicinfotech.com" className="text-blue-600 hover:text-blue-700">
//                     purna@robonicinfotech.com
//                   </a>
//                 </div>
//               </motion.div>
//             </div>
//           </AnimatedSection>

//           {/* Contact Form */}
//           <AnimatedSection
//             animation={{
//               initial: { opacity: 0, x: 50 },
//               animate: { opacity: 1, x: 0 },
//               transition: { duration: 0.8, delay: 0.2 }
//             }}
//           >
//             <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
//               <div className="space-y-6">
//                 <div>
//                   <label className="block text-gray-700 font-medium mb-2">Name</label>
//                   <input
//                     type="text"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
//                     placeholder="Your Name"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-gray-700 font-medium mb-2">Email</label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
//                     placeholder="your.email@example.com"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-gray-700 font-medium mb-2">Phone</label>
//                   <input
//                     type="tel"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
//                     placeholder="+91 1234567890"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-gray-700 font-medium mb-2">Subject</label>
//                   <input
//                     type="text"
//                     name="subject"
//                     value={formData.subject}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
//                     placeholder="How can we help you?"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-gray-700 font-medium mb-2">Message</label>
//                   <textarea
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     required
//                     rows="5"
//                     className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all resize-none"
//                     placeholder="Tell us more about your project..."
//                   />
//                 </div>

//                 <Button type="submit" size="lg" icon className="w-full">
//                   Send Message
//                 </Button>
//               </div>
//             </form>
//           </AnimatedSection>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ContactUs;

// src/pages/ContactUs.jsx
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import SectionTitle from "../components/common/SectionTitle";
import AnimatedSection from "../components/common/AnimatedSection";
import Button from "../components/common/Button";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here
  };

  return (
    <div className="min-h-screen py-20 bg-linear-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle="Get In Touch" title="Contact Us" />

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto mb-20">
          {/* Contact Information */}
          <AnimatedSection
            animation={{
              initial: { opacity: 0, x: -50 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.8 },
            }}
          >
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-gray-800">
                  Let's Talk
                </h3>
                <p className="text-gray-600 leading-relaxed mb-8">
                  We'd love to hear from you! Whether you have a question about
                  our services, need a custom solution, or just want to say
                  hello, our team is ready to answer all your questions.
                </p>
              </div>

              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-lg"
              >
                <div className="w-12 h-12 rounded-lg bg-linear-to-br from-blue-600 to-cyan-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Address</h4>
                  <p className="text-gray-600">
                    102, Elecon Arcade, First Floor, Opp Marol Metro Station,
                    Marol, Andheri East, Mumbai-400 059.
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-lg"
              >
                <div className="w-12 h-12 rounded-lg bg-linear-to-br from-purple-600 to-pink-600 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Phone</h4>
                  <a
                    href="tel:+919870786783"
                    className="text-blue-600 hover:text-blue-700"
                  >
                    +91 9870786783
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-lg"
              >
                <div className="w-12 h-12 rounded-lg bg-linear-to-br from-green-600 to-teal-600 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Email</h4>
                  <a
                    href="mailto:purna@robonicinfotech.com"
                    className="text-blue-600 hover:text-blue-700"
                  >
                    purna@robonicinfotech.com
                  </a>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection
            animation={{
              initial: { opacity: 0, x: 50 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.8, delay: 0.2 },
            }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
                    placeholder="Your Name"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
                    placeholder="+91 1234567890"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
                    placeholder="How can we help you?"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all resize-none"
                    placeholder="Tell us more about your project..."
                  />
                </div>

                <Button type="submit" size="lg" icon className="w-full">
                  Send Message
                </Button>
              </div>
            </form>
          </AnimatedSection>
        </div>

        {/* Google Map Embed Section */}
        <div className="max-w-6xl mx-auto">
          <AnimatedSection
            animation={{
              initial: { opacity: 0, y: 50 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8, delay: 0.3 },
            }}
          >
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="p-8 border-b border-gray-200">
                <h3 className="text-2xl font-bold text-gray-800">
                  Visit Our Office
                </h3>
                <p className="text-gray-600 mt-2">
                  You can find us at our office in Andheri, Mumbai. We're here
                  to help!
                </p>
              </div>

              <div className="w-full h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d479.2271241107186!2d72.87967845797533!3d19.10757445401681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9a7a2c7d9c7%3A0x71f8c7eaf8adc7b3!2sAqualife%20Ever!5e1!3m2!1sen!2sin!4v1729499804459!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Robonic Infotech Office Location"
                />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
