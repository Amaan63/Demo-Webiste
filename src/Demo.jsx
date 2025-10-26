import React, { useState, useEffect } from 'react';
import {
  Mail, Phone, MapPin, Menu, X, CheckCircle, Users, Briefcase, Calendar, Network,
  Code, Database, Smartphone, Rfid, Gps, CreditCard, ChevronLeft, ChevronRight,
  Star, Twitter, Facebook, Linkedin, Instagram, AppWindow, Globe, MessageSquare,
  ThumbsUp, MessageCircle, Combine, ShieldCheck, Plug
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Navigation Data ---
const navLinks = [
  { name: 'Home' },
  { name: 'About Us' },
  { name: 'Services' },
  { name: 'Products' },
  { name: 'Portfolio' },
  { name: 'Blog' },
  { name: 'Careers' },
  { name: 'Contact Us' },
];

const contactInfo = {
  email: 'purna@robonicinfotech.com',
  phone: '+91 9870786783',
  address: 'Andheri East, Mumbai-400059.',
  fullAddress: '102, Elecon Arcade, First Floor, Opp Marol Metro Station, Marol, Andheri East, Mumbai-400 059.',
  web: 'www.robonicinfotech.com'
};

// --- Main App Component ---
export default function App() {
  const [page, setPage] = useState('Home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (pageName) => {
    setPage(pageName);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0); // Scroll to top on page change
  };

  return (
    <div className="font-sans text-gray-800 antialiased">
      {/* --- Top Header --- */}
      <TopHeader />

      {/* --- Main Navigation --- */}
      <Navbar
        currentPage={page}
        onNavigate={handleNavigate}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* --- Mobile Menu --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu
            onClose={() => setIsMobileMenuOpen(false)}
            onNavigate={handleNavigate}
          />
        )}
      </AnimatePresence>

      {/* --- Page Content --- */}
      <main>
        {(() => {
          switch (page) {
            case 'Home':
              return <HomePage />;
            case 'About Us':
              return <PlaceholderPage title="About Us" />;
            case 'Services':
              return <PlaceholderPage title="Services" />;
            case 'Products':
              return <PlaceholderPage title="Products" />;
            case 'Portfolio':
              return <PlaceholderPage title="Portfolio" />;
            case 'Blog':
              return <PlaceholderPage title="Blog" />;
            case 'Careers':
              return <PlaceholderPage title="Careers" />;
            case 'Contact Us':
              return <PlaceholderPage title="Contact Us" />;
            default:
              return <HomePage />;
          }
        })()}
      </main>

      {/* --- Footer --- */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

// --- Shared Components ---

function TopHeader() {
  return (
    <div className="hidden bg-gray-800 text-gray-300 px-4 py-2 text-sm md:block">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex gap-6">
          <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
            <Mail size={16} />
            <span>{contactInfo.email}</span>
          </a>
          <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-2 hover:text-white transition-colors">
            <Phone size={16} />
            <span>{contactInfo.phone}</span>
          </a>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={16} />
          <span>{contactInfo.address}</span>
        </div>
      </div>
    </div>
  );
}

function Navbar({ currentPage, onNavigate, onOpenMobileMenu }) {
  return (
    <nav className="sticky top-0 z-40 bg-white shadow-md px-4 py-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* --- Logo --- */}
        <button onClick={() => onNavigate('Home')} className="text-2xl font-bold text-blue-700">
          Robonic<span className="text-gray-800">Infotech</span>
        </button>

        {/* --- Desktop Navigation --- */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => onNavigate(link.name)}
              className={`pb-2 font-medium transition-all
                ${currentPage === link.name
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
                }`}
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => onNavigate('Contact Us')}
            className="ml-4 px-5 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors"
          >
            Let's Talk
          </button>
        </div>

        {/* --- Mobile Menu Button --- */}
        <button
          className="lg:hidden text-gray-700"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={28} />
        </button>
      </div>
    </nav>
  );
}

function MobileMenu({ onClose, onNavigate }) {
  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed top-0 right-0 w-full max-w-sm h-full bg-white z-50 shadow-xl p-6"
    >
      <div className="flex justify-between items-center mb-8">
        <span className="text-xl font-bold text-blue-700">Robonic<span className="text-gray-800">Infotech</span></span>
        <button onClick={onClose} className="text-gray-600" aria-label="Close navigation menu">
          <X size={28} />
        </button>
      </div>
      <nav className="flex flex-col gap-4">
        {navLinks.map((link) => (
          <button
            key={link.name}
            onClick={() => onNavigate(link.name)}
            className="text-left text-lg text-gray-700 hover:text-blue-600 p-2 rounded-md transition-colors"
          >
            {link.name}
          </button>
        ))}
        <button
          onClick={() => onNavigate('Contact Us')}
          className="mt-4 w-full px-5 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors"
        >
          Let's Talk
        </button>
      </nav>
    </motion.div>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* --- About --- */}
        <div>
          <h4 className="text-xl font-bold text-white mb-4">Robonic Infotech</h4>
          <p className="text-sm mb-4">
            Robonic Infotech an India based R&D - IT Solutions B2B Company, provides full-spectrum leading-edge solutions to our clients.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"><Twitter size={20} /></a>
            <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"><Facebook size={20} /></a>
            <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"><Instagram size={20} /></a>
          </div>
        </div>

        {/* --- Latest Blog --- */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Latest Blog</h4>
          <div className="flex flex-col gap-4">
            <a href="#" className="text-sm hover:text-white transition-colors">Latest Technology News</a>
            <a href="#" className="text-sm hover:text-white transition-colors">Latest Technology News</a>
            <a href="#" className="text-sm hover:text-white transition-colors">Mobile Application</a>
          </div>
        </div>

        {/* --- Quick Links --- */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><button onClick={() => onNavigate('Home')} className="hover:text-white transition-colors">Home</button></li>
            <li><button onClick={() => onNavigate('About Us')} className="hover:text-white transition-colors">About Us</button></li>
            <li><button onClick={() => onNavigate('Portfolio')} className="hover:text-white transition-colors">Portfolio</button></li>
            <li><button onClick={() => onNavigate('Careers')} className="hover:text-white transition-colors">Careers</button></li>
            <li><button onClick={() => onNavigate('Contact Us')} className="hover:text-white transition-colors">Contact Us</button></li>
          </ul>
        </div>

        {/* --- Contact Address --- */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Contact Address</h4>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <MapPin size={24} className="text-blue-500 shrink-0 mt-1" />
              <span>{contactInfo.fullAddress}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={20} className="text-blue-500 shrink-0 mt-1" />
              <span>{contactInfo.phone}</span>
            </li>
            <li className="flex gap-3">
              <Mail size={20} className="text-blue-500 shrink-0 mt-1" />
              <span>{contactInfo.email}</span>
            </li>
            <li className="flex gap-3">
              <Globe size={20} className="text-blue-500 shrink-0 mt-1" />
              <span>{contactInfo.web}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* --- Copyright Bar --- */}
      <div className="border-t border-gray-700 mt-12 pt-8 text-center text-sm">
        <p>© 2010-2024 Robonic Infotech , All right reserved.</p>
      </div>
    </footer>
  );
}

// --- Page Components ---

// Animation variants for sections
const sectionFadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
};

const staggeredContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const staggeredItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <ServicesHighlightSection />
      <AboutHighlightSection />
      <BlogHighlightSection />
      <TestimonialsSection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="bg-white overflow-hidden">
      <div className="container mx-auto px-4 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-12">
        {/* --- Text Content --- */}
        <motion.div
          className="lg:w-1/2 text-center lg:text-left"
          initial="hidden"
          animate="visible"
          variants={sectionFadeIn}
        >
          <span className="text-lg font-semibold text-blue-600">Best IT Solutions</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mt-2 mb-4">
            that you need!
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-6">
            An Innovative IT Solutions Agency
          </p>
          <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0">
            We transform your ideas into powerful web and app solutions, partnering with you from concept to code for exceptional results.
          </p>
          <a
            href="#services" // Links to services section
            className="inline-block px-8 py-3 bg-blue-600 text-white text-lg font-medium rounded-full hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
          >
            Explore Solutions
          </a>
        </motion.div>

        {/* --- Image --- */}
        <motion.div
          className="lg:w-1/2"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <img
            src="https://placehold.co/600x450/3B82F6/FFFFFF?text=Innovative+IT+Solutions"
            alt="Innovative IT Solutions"
            className="rounded-lg shadow-2xl w-full"
            onError={(e) => e.target.src = 'https://placehold.co/600x450'}
          />
        </motion.div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: Combine,
    title: 'Truly Integrated',
    description: 'Seamless integration across platforms ensures a unified productive workflow.'
  },
  {
    icon: Smartphone,
    title: 'Mobile Accessibility',
    description: 'Access applications anywhere with our mobile-friendly solutions for professionals.'
  },
  {
    icon: ShieldCheck,
    title: 'Built-in Compliance',
    description: 'Built-in compliance features help meet industry standards and regulations.'
  },
  {
    icon: Plug,
    title: 'Integrations',
    description: 'Easily connect with existing tools and software, allowing for a customized approach.'
  }
];

function FeaturesSection() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggeredContainer}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-shadow"
              variants={staggeredItem}
            >
              <div className="inline-block p-4 bg-blue-100 text-blue-600 rounded-full mb-4">
                <feature.icon size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const stats = [
  { icon: Users, number: '200+', label: 'Success in getting happy customers' },
  { icon: Briefcase, number: '70+', label: 'Projects' },
  { icon: Calendar, number: '13+', label: 'Years of Experience' },
  { icon: Network, number: '24+', label: 'Supported Networks' },
];

function StatsSection() {
  return (
    <section className="bg-blue-600 text-white py-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggeredContainer}
        >
          {stats.map((stat, index) => (
            <motion.div key={index} variants={staggeredItem}>
              <div className="inline-block p-4 bg-white text-blue-600 rounded-full mb-4">
                <stat.icon size={36} />
              </div>
              <div className="text-5xl font-extrabold">{stat.number}</div>
              <div className="text-lg font-medium mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const services = [
  { icon: Code, title: 'Custom Software Development' },
  { icon: Database, title: 'Customer Relationship Management (CRM)' },
  { icon: AppWindow, title: 'Web Application Development' },
  { icon: Globe, title: 'Developing Dynamic Website' },
  { icon: MessageSquare, title: 'Sms Whatsapp Integration & SMS Gateway (API)' },
  { icon: Smartphone, title: 'Mobile App Development' },
  { icon: Rfid, title: 'RFID attendance solution' },
  { icon: Gps, title: 'GPS Tracking Support' },
  { icon: CreditCard, title: 'Payment Gateway' },
];

function ServicesHighlightSection() {
  return (
    <section id="services" className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionFadeIn}
        >
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here are several services offered by our company.
          </p>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggeredContainer}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow flex flex-col"
              variants={staggeredItem}
            >
              <div className="p-4 bg-blue-100 text-blue-600 rounded-full mb-5 self-start">
                <service.icon size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
              <a href="#" className="mt-auto text-blue-600 font-medium hover:underline">
                Read More
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function AboutHighlightSection() {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
        <motion.div
          className="lg:w-1/2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionFadeIn}
        >
          <img
            src="https://placehold.co/550x400/F3F4F6/333333?text=Our+Team+at+Robonic"
            alt="Robonic Infotech Team"
            className="rounded-lg shadow-xl w-full"
            onError={(e) => e.target.src = 'https://placehold.co/550x400'}
          />
        </motion.div>
        <motion.div
          className="lg:w-1/2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionFadeIn}
        >
          <h2 className="text-4xl font-extrabold text-gray-900 mb-6">About Robonic Infotech</h2>
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Robonic Infotech an India based R&D - IT Solutions B2B Company, provides full-spectrum leading-edge solutions to our clients, including IT Infrastructure Development, School-College & Universities IT Solution Our goal is to serve our customers with the utmost integrity and competence.
          </p>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            ERP Solution for SME & Giant Corporate Sector, Custom Software Development, Life-Cycle Support, Web Services to major Organizations worldwide. We guarantee Quality, Excellence and Virtue in delivery of Web Services.
          </p>
          <a
            href="#"
            className="inline-block px-8 py-3 bg-blue-600 text-white text-lg font-medium rounded-full hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
            onClick={(e) => { e.preventDefault(); /* Ideally onNavigate('About Us') */ }}
          >
            Learn More About Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}

const blogPosts = [
  {
    day: '02',
    month: 'Nov',
    year: '2016',
    title: 'The Future of Custom Software',
    comments: 12,
    likes: 22,
    img: 'https://placehold.co/400x250/E0E7FF/1D4ED8?text=Blog+Post+1'
  },
  {
    day: '02',
    month: 'Nov',
    year: '2016',
    title: 'Why Mobile-First Matters',
    comments: 12,
    likes: 22,
    img: 'https://placehold.co/400x250/E0E7FF/1D4ED8?text=Blog+Post+2'
  },
  {
    day: '02',
    month: 'Nov',
    year: '2016',
    title: 'Understanding CRM Solutions',
    comments: 12,
    likes: 22,
    img: 'https://placehold.co/400x250/E0E7FF/1D4ED8?text=Blog+Post+3'
  }
];

function BlogHighlightSection() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionFadeIn}
        >
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Latest Blogs</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Take a Look at some of our latest Blogs
          </p>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggeredContainer}
        >
          {blogPosts.map((post, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
              variants={staggeredItem}
            >
              <div className="relative">
                <img
                  src={post.img}
                  alt={post.title}
                  className="w-full h-56 object-cover"
                  onError={(e) => e.target.src = 'https://placehold.co/400x250'}
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-md text-center">
                  <span className="text-2xl font-bold block">{post.day}</span>
                  <span className="text-sm uppercase">{post.month} {post.year}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 hover:text-blue-600 transition-colors">
                  <a href="#">{post.title}</a>
                </h3>
                <div className="flex justify-between text-gray-500 text-sm">
                  <div className="flex items-center gap-2">
                    <MessageCircle size={16} />
                    <span>{post.comments} Comments</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ThumbsUp size={16} />
                    <span>{post.likes} Likes</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: 'Mr. Simson Kochan',
    role: 'Principal, Holy Angel High School',
    text: 'This is to certify that the "EdusoftERP": educational application is really based on the latest technology which is very useful for the day to day activities and administration of the school.This software has brought down the work load of our staff beyond the limit. His sincere day to day service extended to our school is really appreciated. I wish him all the best of good luck for his bright future.'
  },
  {
    name: 'Mrs.Priyambada Patro',
    role: 'Principal, Victories Kids Pre-School',
    text: 'I’m proud to oversee such a talented team of senior developers at Robonic Infotech. Their commitment to excellence and collaborative spirit fosters an environment where innovation thrives and projects succeed.'
  },
  {
    name: 'Mr. RajKumar Mishra',
    role: 'Chairman, Sri G.P.M Degree College',
    text: 'Our College is using complete EdusoftERP features. The software was developed as per our requirement, team of EdusoftERP are helpful and attend to us as and whenever we need their help. We are satisfied with the installed module till date.'
  },
  {
    name: 'Mr.L.B.Pandey',
    role: 'President, Sanatan International Academy',
    text: 'Our school has been using the “School Management System” of EdusoftERP,Mumbai since the inception of the school in 2017. We are satisfied with the prompt service and support we receive from the EdusoftERP team. We wish them all the best.'
  },
  {
    name: 'Ms.Manjusha Sharma',
    role: 'Principal, Kedarnath Vidya Prasharini’s High School',
    text: 'We are glade that we have purchased school administrative software from you. Your services and support from your team have let us use soft ware successfully. May God bless you for your efforts and hard work. On behalf of Kedarnath Vidya Prasarini\'s English High School I wish you best wishes & good luck for there bright future.'
  }
];

function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const nextTestimonial = () => {
    setCurrent(current === testimonials.length - 1 ? 0 : current + 1);
  };

  const prevTestimonial = () => {
    setCurrent(current === 0 ? testimonials.length - 1 : current - 1);
  };

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionFadeIn}
        >
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Our Client Saying!</h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-gray-50 p-8 md:p-12 rounded-xl shadow-xl text-center"
            >
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-lg text-gray-600 mb-6 italic leading-relaxed">
                "{testimonials[current].text}"
              </p>
              <h4 className="text-xl font-semibold text-gray-900">{testimonials[current].name}</h4>
              <p className="text-blue-600 font-medium">{testimonials[current].role}</p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prevTestimonial}
            className="absolute top-1/2 -left-4 md:-left-16 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-100 transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} className="text-blue-600" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute top-1/2 -right-4 md:-right-16 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-100 transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} className="text-blue-600" />
          </button>
        </div>
      </div>
    </section>
  );
}

// --- Placeholder Page ---
function PlaceholderPage({ title }) {
  return (
    <div className="container mx-auto px-4 py-20 min-h-[50vh] flex items-center justify-center">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={sectionFadeIn}
        className="text-center"
      >
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">{title}</h1>
        <p className="text-xl text-gray-600">This page is under construction. Check back soon!</p>
      </motion.div>
    </div>
  );
}
