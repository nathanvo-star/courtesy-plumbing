import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HistorySection } from './components/HistorySection';
import { ServicesSection } from './components/ServicesSection';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GeminiConcierge } from './components/GeminiConcierge';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <HistorySection />
        <ServicesSection />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
      <GeminiConcierge />
    </div>
  );
};

export default App;