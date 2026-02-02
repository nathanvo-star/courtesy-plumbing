import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
             <div className="text-2xl font-serif font-bold tracking-tight mb-2">
              ACE PELIZON<span className="text-ace-gold">.</span>
            </div>
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Ace Pelizon Plumbing. All rights reserved.
            </p>
          </div>
          
          <div className="flex gap-8 text-sm text-slate-400">
            <a href="#" className="hover:text-ace-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-ace-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-ace-gold transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};