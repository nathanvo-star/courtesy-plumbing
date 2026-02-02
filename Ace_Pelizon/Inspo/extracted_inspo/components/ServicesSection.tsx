import React from 'react';
import { Droplets, Wrench, Search, Zap, PenTool, Shield } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    title: "Smart Leak Detection",
    description: "Using advanced acoustic and thermal imaging to find leaks without tearing up your walls.",
    icon: <Search className="w-8 h-8 text-ace-gold" />,
  },
  {
    title: "Hydro-Jetting",
    description: "High-pressure innovation to clear years of buildup, restoring pipes to near-original capacity.",
    icon: <Droplets className="w-8 h-8 text-ace-gold" />,
  },
  {
    title: "Trenchless Sewer Repair",
    description: "Fixing underground lines with minimal excavation. Saving your lawn and your timeline.",
    icon: <Zap className="w-8 h-8 text-ace-gold" />,
  },
  {
    title: "Tankless Water Heaters",
    description: "Energy-efficient, on-demand hot water systems installed with precision and care.",
    icon: <Shield className="w-8 h-8 text-ace-gold" />,
  },
  {
    title: "Whole Home Repiping",
    description: "Replace aging galvanized pipes with modern PEX or copper for decades of clean water.",
    icon: <Wrench className="w-8 h-8 text-ace-gold" />,
  },
  {
    title: "Precision Fixtures",
    description: "Installation of high-end, water-saving fixtures that blend aesthetics with functionality.",
    icon: <PenTool className="w-8 h-8 text-ace-gold" />,
  }
];

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-ace-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Master Craftsmanship, <br />Modern Tools</h2>
          <p className="text-slate-300 text-lg">
            We combine the problem-solving wisdom of three generations with the cutting-edge technology of today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="mb-6 p-4 bg-ace-blue rounded-xl inline-block shadow-lg group-hover:scale-110 transition-transform duration-300 border border-white/10">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};