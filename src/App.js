import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';

import Projects from './components/Projects';


import Contact from './components/Contact';

// ... rest of your App.js code ...

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-16 sm:pt-18 lg:pt-20">
        <Hero />

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
          <About />
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
          <Education />
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
          <Skills />
        </motion.div>

        

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
          <Projects />
        </motion.div>

        

       

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
          <Contact />
        </motion.div>
      </main>

      <footer className="py-10 sm:py-12 text-center text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50">
        <p className="text-sm sm:text-base">
          © {new Date().getFullYear()} P Siddharth • Built with React & Tailwind
        </p>
      </footer>
    </div>
  );
}

export default App;