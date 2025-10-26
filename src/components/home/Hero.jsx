// // src/components/home/Hero.jsx
// import { motion } from 'framer-motion';
// import { Sparkles, Code2, Zap } from 'lucide-react';
// import Button from '../common/Button';

// const Hero = () => {
//   return (
//     <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-blue-600 via-cyan-600 to-blue-800">
//       {/* Animated Background Elements */}
//       <div className="absolute inset-0 overflow-hidden">
//         <motion.div
//           animate={{
//             scale: [1, 1.2, 1],
//             rotate: [0, 90, 0],
//           }}
//           transition={{ duration: 20, repeat: Infinity }}
//           className="absolute -top-1/2 -left-1/2 w-full h-full bg-blue-500/20 rounded-full blur-3xl"
//         />
//         <motion.div
//           animate={{
//             scale: [1.2, 1, 1.2],
//             rotate: [90, 0, 90],
//           }}
//           transition={{ duration: 15, repeat: Infinity }}
//           className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-cyan-500/20 rounded-full blur-3xl"
//         />
//       </div>

//       <div className="container mx-auto px-4 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-12 items-center">
//           {/* Left Content */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-white"
//           >
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.2 }}
//               className="flex items-center gap-2 mb-6"
//             >
//               <Sparkles className="w-6 h-6 text-yellow-300" />
//               <span className="text-lg font-semibold">Best IT Solutions</span>
//             </motion.div>

//             <motion.h1
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.3 }}
//               className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
//             >
//               that you need!
//             </motion.h1>

//             <motion.h2
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.4 }}
//               className="text-2xl md:text-3xl font-semibold mb-6 text-blue-100"
//             >
//               An Innovative IT Solutions Agency
//             </motion.h2>

//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.5 }}
//               className="text-lg md:text-xl mb-8 text-blue-50 leading-relaxed"
//             >
//               We transform your ideas into powerful web and app solutions, partnering with you from concept to code for exceptional results.
//             </motion.p>

//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.6 }}
//               className="flex flex-wrap gap-4"
//             >
//               <Button variant="outline" size="lg" icon>
//                 Purchase This Now
//               </Button>
//               <Button variant="secondary" size="lg">
//                 Learn More
//               </Button>
//             </motion.div>
//           </motion.div>

//           {/* Right Content - Feature Cards */}
//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="grid grid-cols-2 gap-6"
//           >
//             {[
//               { icon: Code2, title: "Fully Responsive & Retina Ready" },
//               { icon: Zap, title: "Built With HTML5 and CSS3" },
//               { icon: Sparkles, title: "Tons of Shortcodes" },
//               { icon: Code2, title: "Wide and Boxed Layout" }
//             ].map((feature, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ delay: 0.4 + index * 0.1 }}
//                 whileHover={{ scale: 1.05, y: -5 }}
//                 className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20"
//               >
//                 <feature.icon className="w-12 h-12 mb-4 text-yellow-300" />
//                 <h3 className="text-white font-semibold">{feature.title}</h3>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </div>

//       {/* Scroll Indicator */}
//       <motion.div
//         animate={{ y: [0, 10, 0] }}
//         transition={{ duration: 1.5, repeat: Infinity }}
//         className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
//       >
//         <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
//           <motion.div
//             animate={{ y: [0, 12, 0] }}
//             transition={{ duration: 1.5, repeat: Infinity }}
//             className="w-1 h-3 bg-white rounded-full mt-2"
//           />
//         </div>
//       </motion.div>
//     </section>
//   );
// };

// export default Hero;
// src/components/home/Hero.jsx
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Sparkles,
  Code2,
  Zap,
  Laptop,
  Smartphone,
  Globe,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import Button from "../common/Button";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      badge: "Best IT Solutions",
      title: "that you need!",
      subtitle: "An Innovative IT Solutions Agency",
      description:
        "We transform your ideas into powerful web and app solutions, partnering with you from concept to code for exceptional results.",
      primaryBtn: "Purchase This Now",
      secondaryBtn: "Learn More",
      image: "businessman", // Professional businessman image
      features: [
        { icon: Code2, text: "Fully Responsive & Retina Ready" },
        { icon: Zap, text: "Built With HTML5 and CSS3" },
        { icon: Sparkles, text: "Tons of Shortcodes" },
        { icon: Globe, text: "Wide and Boxed Layout" },
      ],
    },
    {
      id: 2,
      badge: "Cutting-Edge Technology",
      title: "Built for the Future",
      subtitle: "Modern Web & App Development",
      description:
        "Experience seamless integration, responsive design, and powerful features that drive your business forward with innovative solutions.",
      primaryBtn: "See Our Work",
      secondaryBtn: "Get Started",
      image: "laptop", // Laptop mockup image
      features: [
        { icon: Laptop, text: "Built Twitter Bootstrap 3" },
        { icon: Smartphone, text: "Touchable Sliders" },
        { icon: Code2, text: "Clean Code Structure" },
        { icon: Zap, text: "Lightning Fast Performance" },
      ],
    },
    {
      id: 3,
      badge: "Premium Solutions",
      title: "Excellence Delivered",
      subtitle: "Professional IT Services",
      description:
        "From concept to deployment, we deliver exceptional results with cutting-edge technology and dedicated support for your success.",
      primaryBtn: "Contact Us",
      secondaryBtn: "View Services",
      image: "mobile", // Mobile app showcase image
      features: [
        { icon: Globe, text: "Global Reach & Support" },
        { icon: Smartphone, text: "Mobile-First Design" },
        { icon: Sparkles, text: "Premium Features" },
        { icon: Laptop, text: "Cross-Platform Solutions" },
      ],
    },
  ];

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlideData = slides[currentSlide];

  return (
    // <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-blue-600 via-cyan-600 to-blue-800 pt-20">
    <section className="relative min-h-screen lg:min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden bg-linear-to-br from-blue-600 via-cyan-600 to-blue-800 pt-28 pb-16">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-blue-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-cyan-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.7 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left Content */}
            <div className="text-white order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-2 mb-6"
              >
                <Sparkles className="w-6 h-6 text-yellow-300" />
                <span className="text-lg font-semibold">
                  {currentSlideData.badge}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              >
                {currentSlideData.title}
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-2xl md:text-3xl font-semibold mb-6 text-blue-100"
              >
                {currentSlideData.subtitle}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-lg md:text-xl mb-8 text-blue-50 leading-relaxed"
              >
                {currentSlideData.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4 mb-8"
              >
                <Button variant="outline" size="lg" icon>
                  {currentSlideData.primaryBtn}
                </Button>
                <Button variant="secondary" size="lg">
                  {currentSlideData.secondaryBtn}
                </Button>
              </motion.div>

              {/* Feature Badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-wrap gap-3"
              >
                {currentSlideData.features.slice(0, 3).map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20"
                  >
                    <feature.icon className="w-4 h-4 text-yellow-300" />
                    <span className="text-sm font-medium">{feature.text}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Content - Visual Showcase */}
            <div className="order-1 lg:order-2">
              {currentSlideData.image === "businessman" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="relative"
                >
                  {/* Businessman Silhouette with Gradient Circle */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-linear-to-br from-yellow-400 via-orange-500 to-pink-500 rounded-full blur-3xl opacity-30 animate-pulse" />
                    <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                      <div className="flex items-center justify-center h-96">
                        <div className="text-center">
                          <div className="w-48 h-48 mx-auto mb-6 rounded-full bg-linear-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
                            <Laptop className="w-24 h-24 text-white" />
                          </div>
                          <h3 className="text-2xl font-bold text-white mb-2">
                            Professional Excellence
                          </h3>
                          <p className="text-blue-100">
                            Trusted by 200+ Clients
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentSlideData.image === "laptop" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="relative"
                >
                  {/* Laptop Mockup */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-linear-to-br from-green-400 via-blue-500 to-purple-500 rounded-3xl blur-3xl opacity-30 animate-pulse" />
                    <div className="relative bg-linear-to-br from-gray-800 to-gray-900 rounded-2xl p-4 border-4 border-gray-700 shadow-2xl">
                      <div className="bg-white rounded-lg h-80 flex items-center justify-center overflow-hidden">
                        <div className="text-center p-8">
                          <Globe className="w-32 h-32 mx-auto text-blue-600 mb-4" />
                          <h3 className="text-2xl font-bold text-gray-800 mb-2">
                            Web Solutions
                          </h3>
                          <p className="text-gray-600">
                            Responsive & Modern Design
                          </p>
                          <div className="flex justify-center gap-2 mt-4">
                            {[1, 2, 3, 4].map((i) => (
                              <div
                                key={i}
                                className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"
                                style={{ animationDelay: `${i * 0.2}s` }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="h-1 bg-gray-700 rounded-full mt-2" />
                    </div>
                  </div>
                </motion.div>
              )}

              {currentSlideData.image === "mobile" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="relative flex justify-center"
                >
                  {/* Mobile Phone Mockup */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-linear-to-br from-purple-400 via-pink-500 to-red-500 rounded-[3rem] blur-3xl opacity-30 animate-pulse" />
                    <div className="relative bg-linear-to-br from-gray-900 to-black rounded-[3rem] p-3 border-8 border-gray-800 shadow-2xl w-80 h-[600px]">
                      <div className="bg-white rounded-[2.5rem] h-full overflow-hidden">
                        <div className="bg-linear-to-br from-blue-500 to-cyan-500 h-24 flex items-end justify-center pb-4">
                          <div className="text-white font-bold text-lg">
                            Smart Eye App
                          </div>
                        </div>
                        <div className="p-6 space-y-4">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-linear-to-br from-blue-400 to-cyan-400" />
                            <div className="flex-1">
                              <div className="h-2 bg-gray-200 rounded w-3/4 mb-2" />
                              <div className="h-2 bg-gray-100 rounded w-1/2" />
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-linear-to-br from-purple-400 to-pink-400" />
                            <div className="flex-1">
                              <div className="h-2 bg-gray-200 rounded w-3/4 mb-2" />
                              <div className="h-2 bg-gray-100 rounded w-1/2" />
                            </div>
                          </div>
                          <Smartphone className="w-16 h-16 mx-auto text-blue-600 mt-8" />
                          <p className="text-center text-gray-600 font-semibold">
                            Mobile First Design
                          </p>
                        </div>
                      </div>
                      <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-black rounded-b-3xl" />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Controls */}
        <div className="absolute bottom-20 left-0 right-0 flex justify-center items-center gap-4 z-20">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevSlide}
            className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>

          {/* Slide Indicators */}
          <div className="absolute bottom-20 left-0 right-0 flex justify-center items-center gap-4 z-30 bg-black/10 backdrop-blur-sm py-2 rounded-full mx-auto w-fit px-6">
            <div className="flex gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "w-8 bg-white"
                      : "w-2 bg-white/40 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextSlide}
            className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all"
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-white rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
