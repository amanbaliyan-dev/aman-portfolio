import { Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Services from './components/sections/Services';
import WhyMe from './components/sections/WhyMe';
import Process from './components/sections/Process';
import Testimonials from './components/sections/Testimonials';
import Blog from './components/sections/Blog';
import Contact from './components/sections/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Loader from './components/Loader';
import { SITE } from './lib/config';

export default function App() {
  return (
    <>
      <Helmet>
        <title>{SITE.name} — {SITE.role} | {SITE.location}</title>
        <meta name="description" content={`${SITE.name} is a ${SITE.role} in ${SITE.location} with ${SITE.yearsExperience} years of experience building scalable web apps, AI integrations, and conversion-focused digital experiences.`} />
      </Helmet>

      <Loader />

      <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded-md focus:bg-brand-500 focus:px-3 focus:py-2 focus:text-white">
        Skip to content
      </a>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <WhyMe />
        <Process />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
