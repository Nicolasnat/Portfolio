import { useEffect } from 'react';
import { ScrollTrigger } from './lib/gsap';
import DotMatrixBackground from './components/DotMatrixBackground/DotMatrixBackground';
import CursorTrail from './components/CursorTrail/CursorTrail';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import Navigation from './components/Navigation/Navigation';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import Experience from './components/Experience/Experience';
import Skills from './components/Skills/Skills';
import Trajectory from './components/Trajectory/Trajectory';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  useEffect(() => {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }
  }, []);

  return (
    <>
      <DotMatrixBackground />
      <CursorTrail />
      <ScrollProgress />
      <Navigation />
      <main className="app-main">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Trajectory />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
