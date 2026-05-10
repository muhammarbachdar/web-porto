import React from 'react';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Experience from './components/Experience';
import Contact from './components/Contact';

function App() {
  return (
    // Membungkus semuanya dalam satu tema utama
    <main className="min-h-screen bg-gray-900 text-gray-50 antialiased font-sans">
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Contact />
    </main>
  );
}

export default App;