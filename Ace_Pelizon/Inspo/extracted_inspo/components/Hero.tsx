import React from 'react';
import { Button } from './Button';
import { ShieldCheck, Clock, Wrench } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1581094794329-cd56b50d89a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-slate-900/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6 animate-fade-in">
          <ShieldCheck size={16} className="text-ace-gold" />
          <span className="text-sm font-semibold tracking-wider uppercase">San Gabriel Valley's #1 Trusted Expert</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
          Legacy Meets <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-ace-gold to-amber-300">
            Innovation
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          We aren't just selling pipes; we're selling 60+ years of reliability. 
          Founded in 1957, Ace Pelizon combines old-school integrity with 
          modern precision.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="primary" size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}>
            Schedule Service
          </Button>
          <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-ace-blue">
            Our History
          </Button>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16 opacity-80">
          <div className="flex flex-col items-center gap-2">
            <div className="text-3xl font-bold text-ace-gold">1957</div>
            <div className="text-xs uppercase tracking-widest text-gray-300">Established</div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="text-3xl font-bold text-ace-gold">24/7</div>
            <div className="text-xs uppercase tracking-widest text-gray-300">Emergency Care</div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="text-3xl font-bold text-ace-gold">5-Star</div>
            <div className="text-xs uppercase tracking-widest text-gray-300">Rated Service</div>
          </div>
        </div>
      </div>
    </div>
  );
};