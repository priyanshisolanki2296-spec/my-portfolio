import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Loading fallback component
const Loader = () => (
  <div className="h-screen flex items-center justify-center bg-[#fafaf9]">
    <div className="w-12 h-12 border-4 border-[#1a1a1a] border-t-transparent rounded-full animate-spin"></div>
  </div>
);

export default function App() {
  const [info, setInfo] = useState({ name: '', role: '', email: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch info from backend API
    const fetchInfo = async () => {
      try {
        const response = await fetch('/api/info');
        const data = await response.json();
        setInfo(data);
      } catch (error) {
        console.error('Error fetching info:', error);
        // Fallback to defaults if API fails
        setInfo({
          name: 'Priyanshi Solanki',
          role: 'Full Stack Developer',
          email: 'priyanshisolanki2296@gmail.com'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchInfo();
    
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-[#fafaf9] text-[#1a1a1a] font-sans selection:bg-[#1a1a1a] selection:text-white">
      <Navbar />

      <main>
        <Hero name={info.name} role={info.role} />
        <About />
        <Skills />
        <Projects />
        <Contact email={info.email} />
        <Footer name={info.name} />
      </main>
    </div>
  );
}
