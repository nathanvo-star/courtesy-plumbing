import React from 'react';
import { Button } from './Button';
import { Phone, MapPin, Clock } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-ace-blue rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid md:grid-cols-2">
            
            {/* Info Side */}
            <div className="p-12 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-ace-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Ready for Reliability?</h2>
                <p className="text-slate-300 mb-12 text-lg">
                  Don't let a small leak become a part of history. Call the experts who have seen it all.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Phone className="text-ace-gold shrink-0" />
                    <div>
                      <div className="font-bold text-lg">Call Us Anytime</div>
                      <div className="text-slate-300">(626) 555-0199</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="text-ace-gold shrink-0" />
                    <div>
                      <div className="font-bold text-lg">Serving the SGV</div>
                      <div className="text-slate-300">Pasadena, Arcadia, San Marino, <br/>and surrounding areas.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="text-ace-gold shrink-0" />
                    <div>
                      <div className="font-bold text-lg">Hours</div>
                      <div className="text-slate-300">Mon-Fri: 7am - 6pm <br/>24/7 Emergency Service</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-white/10">
                <p className="text-sm text-slate-400">
                  License #123456 • Bonded & Insured
                </p>
              </div>
            </div>

            {/* Form Side */}
            <div className="p-12 bg-white">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-ace-gold focus:border-transparent outline-none transition-all" placeholder="Your Name" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                  <input type="tel" id="phone" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-ace-gold focus:border-transparent outline-none transition-all" placeholder="(555) 555-5555" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">How can we help?</label>
                  <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-ace-gold focus:border-transparent outline-none transition-all" placeholder="Describe your plumbing issue..."></textarea>
                </div>
                <Button variant="primary" className="w-full">
                  Request Service
                </Button>
                <p className="text-xs text-center text-slate-500 mt-4">
                  We usually respond within 1 hour during business hours.
                </p>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};