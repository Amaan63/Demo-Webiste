// src/pages/Home.jsx
import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import Stats from '../components/home/Stats';
import Services from '../components/home/Services';
import About from '../components/home/About';
import Testimonials from '../components/home/Testimonials';
import Blogs from '../components/home/Blogs';

const Home = () => {
  return (
    <div >
      <Hero />
      <Features />
      <Stats />
      <Services />
      <About />
      <Testimonials />
      <Blogs />
    </div>
  );
};

export default Home;