// // src/components/layout/Footer.jsx
// import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
// import { Link } from 'react-router-dom';

// const Footer = () => {
//   return (
//     <footer className="bg-linear-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
//       <div className="container mx-auto px-4 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
//           {/* About Section */}
//           <div>
//             <h3 className="text-xl font-bold mb-4">About Us</h3>
//             <p className="text-gray-300 text-sm leading-relaxed">
//               Robonic Infotech an India based R&D - IT Solutions B2B Company, provides full-spectrum leading-edge solutions to our clients, including IT Infrastructure Development, School-College & Universities IT Solution, ERP Solution for SME & Giant Corporate Sector, Custom Software Development, Life-Cycle Support, Web Services to major Organizations worldwide.
//             </p>
//           </div>

//           {/* Latest Blog */}
//           <div>
//             <h3 className="text-xl font-bold mb-4">Latest Blog</h3>
//             <ul className="space-y-3">
//               <li>
//                 <Link to="/blog" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">
//                   Latest Technology News
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/blog" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">
//                   Latest Technology News
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/blog" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">
//                   Mobile Application
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="text-xl font-bold mb-4">Quick Links</h3>
//             <ul className="space-y-3">
//               <li><Link to="/" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Home</Link></li>
//               <li><Link to="/about" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">About Us</Link></li>
//               <li><Link to="/portfolio" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Portfolio</Link></li>
//               <li><Link to="/careers" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Careers</Link></li>
//               <li><Link to="/contact" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Contact Us</Link></li>
//             </ul>
//           </div>

//           {/* Contact Address */}
//           <div>
//             <h3 className="text-xl font-bold mb-4">Contact Address</h3>
//             <ul className="space-y-3 text-sm">
//               <li className="flex items-start gap-2">
//                 <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-1" />
//                 <span className="text-gray-300">
//                   102, Elecon Arcade, First Floor, Opp Marol Metro Station, Marol, Andheri East, Mumbai-400 059.
//                 </span>
//               </li>
//               <li className="flex items-center gap-2">
//                 <Phone className="w-5 h-5 text-blue-400 shrink-0" />
//                 <a href="tel:+919870786783" className="text-gray-300 hover:text-blue-400 transition-colors">
//                   +91 9870786783
//                 </a>
//               </li>
//               <li className="flex items-center gap-2">
//                 <Mail className="w-5 h-5 text-blue-400 shrink-0" />
//                 <a href="mailto:purna@robonicinfotech.com" className="text-gray-300 hover:text-blue-400 transition-colors">
//                   purna@robonicinfotech.com
//                 </a>
//               </li>
//             </ul>
//           </div>
//         </div>

//         {/* Social Media & Copyright */}
//         <div className="border-t border-gray-700 pt-8">
//           <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//             <p className="text-gray-400 text-sm">
//               © 2010-2024 Robonic Infotech, All right reserved.
//             </p>
//             <div className="flex gap-4">
//               <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
//                 <Facebook className="w-5 h-5" />
//               </a>
//               <a href="#" className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
//                 <Twitter className="w-5 h-5" />
//               </a>
//               <a href="#" className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors">
//                 <Linkedin className="w-5 h-5" />
//               </a>
//               <a href="#" className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors">
//                 <Instagram className="w-5 h-5" />
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

// src/components/layout/Footer.jsx
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Github,
  Youtube,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Footer = () => {
  const footerLinks = {
    company: [
      { name: "About Us", path: "/about" },
      { name: "Why Choose Us?", path: "/about" },
      { name: "Our Users", path: "/about" },
      { name: "Testimonial", path: "/#testimonials" },
    ],
    resources: [
      { name: "Features", path: "/" },
      { name: "Who Can Use?", path: "/" },
      { name: "Training", path: "/" },
      { name: "Comparison", path: "/" },
    ],
    policy: [
      { name: "Terms & Conditions", path: "/" },
      { name: "Privacy Policy", path: "/" },
      { name: "Security and Compliance", path: "/" },
      { name: "Payment Policy", path: "/" },
    ],
    social: [
      { icon: Facebook, url: "https://facebook.com", label: "Facebook" },
      { icon: Instagram, url: "https://instagram.com", label: "Instagram" },
      { icon: Twitter, url: "https://twitter.com", label: "Twitter" },
      { icon: Linkedin, url: "https://linkedin.com", label: "LinkedIn" },
      { icon: Youtube, url: "https://youtube.com", label: "YouTube" },
      { icon: Github, url: "https://github.com", label: "GitHub" },
    ],
  };

  return (
    <footer className="bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 text-white pt-20 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          {/* Logo & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">
                <span className="text-blue-400">Robonic</span>
                <span className="text-white">Infotech</span>
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                We helping you to automate your institution. Avoid data loss &
                enable consistent messaging with features of integrations,
                mobile apps and great support at an affordable price with
                modern, simple & customizable technologies.
              </p>
            </div>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-bold mb-4 pb-3 border-b border-blue-500">
              Company
            </h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-bold mb-4 pb-3 border-b border-orange-500">
              Resource
            </h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Terms & Policy Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-lg font-bold mb-4 pb-3 border-b border-pink-500">
              Terms & Policy
            </h4>
            <ul className="space-y-2">
              {footerLinks.policy.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect With Us */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h4 className="text-lg font-bold mb-4 pb-3 border-b border-cyan-500">
              Connect with us
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/contact"
                  className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                >
                  Get A Demo
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                >
                  Support
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                >
                  Partner With Us
                </Link>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-6"
        >
          {/* Left Side - Product Info */}
          <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-400">
            <span>A Product of ROBONIC INFOTECH</span>
            <span className="hidden md:inline">•</span>
            <span>© 2010-2024 Robonic Infotech, All right reserved.</span>
          </div>

          {/* Right Side - Social Links */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">FOLLOW US ON :</span>
            <div className="flex gap-3">
              {footerLinks.social.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-8 h-8 rounded-full bg-linear-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white hover:shadow-lg transition-shadow"
                    title={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
