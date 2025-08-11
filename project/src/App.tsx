import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SearchSection from './components/SearchSection';
import Chatbot from './components/Chatbot';
import LegalQueryForm from './components/LegalQueryForm';
import IPCReference from './components/IPCReference';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.6,
      rootMargin: '-50px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          if (id) setActiveSection(id);
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        activeSection={activeSection} 
        onNavigate={scrollToSection}
        onChatToggle={() => setIsChatbotOpen(!isChatbotOpen)}
      />
      
      <main className="relative">
        <section id="home">
          <Hero onGetStarted={() => scrollToSection('search')} />
        </section>
        
        <section id="search" className="py-20 bg-white">
          <SearchSection />
        </section>
        
        <section id="ipc-reference" className="py-20 bg-gray-50">
          <IPCReference />
        </section>
        
        <section id="contact" className="py-20 bg-white">
          <LegalQueryForm />
        </section>
      </main>
      
      <Footer />
      
      <Chatbot 
        isOpen={isChatbotOpen} 
        onClose={() => setIsChatbotOpen(false)} 
      />
    </div>
  );
}

export default App;