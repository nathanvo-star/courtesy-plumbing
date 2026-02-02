import React from 'react';
import { Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-ace-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-ace-blue mb-4">The SGV Seal of Approval</h2>
          <p className="text-slate-600">Neighbors trusting neighbors since '57.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              text: "They fixed a pipe issue that three other plumbers couldn't diagnose. The technician used a camera system I'd never seen before. Old school polite, new school tech.",
              author: "Robert C.",
              area: "Pasadena, CA"
            },
            {
              text: "My grandfather used Ace, my dad used Ace, and now I use Ace. Reliability isn't just a word to them, it's a family tradition.",
              author: "Sarah J.",
              area: "Arcadia, CA"
            },
            {
              text: "Called at 2 AM for a burst pipe. They were there in 45 minutes. Calm, professional, and efficient. Worth every penny for the peace of mind.",
              author: "Miguel R.",
              area: "San Marino, CA"
            }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-ace-gold">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={16} className="fill-ace-gold text-ace-gold" />
                ))}
              </div>
              <p className="text-slate-700 italic mb-6">"{item.text}"</p>
              <div>
                <div className="font-bold text-ace-blue">{item.author}</div>
                <div className="text-xs text-slate-500 uppercase tracking-wide">{item.area}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};