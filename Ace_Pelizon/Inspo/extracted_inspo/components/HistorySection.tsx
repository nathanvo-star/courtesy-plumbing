import React from 'react';

export const HistorySection: React.FC = () => {
  return (
    <section id="legacy" className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Grid */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-ace-gold/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-ace-blue/10 rounded-full blur-2xl"></div>
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Vintage Plumbing Tools" 
                className="rounded-2xl shadow-xl mt-12 w-full h-64 object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <img 
                src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Modern Technician" 
                className="rounded-2xl shadow-xl w-full h-64 object-cover"
              />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-full shadow-2xl border-4 border-ace-gold text-center w-40 h-40 flex flex-col justify-center items-center z-10">
              <span className="block text-4xl font-serif font-bold text-ace-blue">67</span>
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-500">Years of<br/>Service</span>
            </div>
          </div>

          {/* Copy */}
          <div className="space-y-8">
            <div className="inline-block px-3 py-1 bg-ace-gray text-ace-blue text-xs font-bold uppercase tracking-widest rounded-full">
              Since 1957
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-ace-blue leading-tight">
              Honoring Our Roots. <br/>
              <span className="text-ace-gold">Embracing the Future.</span>
            </h2>
            <div className="space-y-6 text-lg text-slate-600 font-light leading-relaxed">
              <p>
                In 1957, the San Gabriel Valley was a different place. But one thing has remained constant: 
                Ace Pelizon Plumbing. What started as a humble operation has grown into the region's 
                most respected plumbing authority.
              </p>
              <p>
                We believe that <strong>legacy isn't just about age—it's about consistency.</strong> For over six decades, 
                we've stood by our work, treating every home like our own. While our values are rooted in the 50s, 
                our methods are strictly 21st century.
              </p>
              <p className="border-l-4 border-ace-gold pl-6 italic text-slate-800">
                "We don't cut corners. We don't upsell unnecessary fixes. We do the job right, just like we have 
                since the beginning."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};