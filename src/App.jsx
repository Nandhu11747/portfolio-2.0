import { useState } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Journey from './components/Journey.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Cursor from './components/Cursor.jsx';
import PageLoader from './components/PageLoader.jsx';

export default function App() {
  const reduce = useReducedMotion();
  const [loading, setLoading] = useState(true);
  const showLoader = loading && !reduce;

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">Skip to content</a>
      {showLoader && <PageLoader onDone={() => setLoading(false)} />}
      <Cursor />
      <Navbar />
      <motion.main
        id="main"
        initial={{ opacity: reduce ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: reduce ? 0 : 0.9 }}
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </motion.main>
      <Footer />
    </MotionConfig>
  );
}
