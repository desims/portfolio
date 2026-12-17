import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import About from './components/About';
import CaseStudies from './components/CaseStudies';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Experiments from './components/Experiments';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import SEO from './components/SEO';
import Skills from './components/Skills';

const App = () => {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <SEO />
        <div className="min-h-screen bg-white dark:bg-gray-900">
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="content" tabIndex={-1} className="outline-none">
            <Hero />
            <About />
            <Projects />
            <CaseStudies />
            <Experience />
            <Skills />
            <Experiments />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </HelmetProvider>
  );
};

export default App;
