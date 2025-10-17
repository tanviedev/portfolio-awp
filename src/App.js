import React from 'react';
import Navbar from './components/Navbar';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cert from './components/Cert';
import Testimonials from './components/Testimonials';

const App = () => (
  <>
    <Navbar />
    <main>
      <About />
      <Projects />
      <Skills />
      <Testimonials />
      <Cert />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;