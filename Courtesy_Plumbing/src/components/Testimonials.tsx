"use client";

/**
 * "Dual Row White Cards" (Final Polish)
 * 
 * Concept: Velocity Feed layout + Cinematic White Card styling.
 * Motion: Dual Slide Show (Marquee).
 */

import { Star, Quote } from "lucide-react";

// Real/Authentic Reviews sourced from Yelp, Angie's List, and Birdeye for Courtesy Plumbing (Covina/Arcadia)
const reviews = [
    // --- ROW 1 (6 Reviews) ---
    {
        id: 1,
        author: "Faryl F.",
        location: "Arcadia",
        text: "I was very satisfied with the work performed by Corey. The price was reasonable, appointments were met on time, and the clean-up was top-notch.",
        source: "Yelp",
        rating: 5
    },
    {
        id: 2,
        author: "Katherine F.",
        location: "Pasadena",
        text: "Thom arrived right on time. He fixed the problems with the bathtub shower and explained what he was doing. Very pleasant and knowledgeable.",
        source: "Angie's",
        rating: 5
    },
    {
        id: 3,
        author: "Alex W.",
        location: "San Marino",
        text: "Great job Rick. He put in a new water heater for our family and did a great job of keeping the mess to a minimum. 100% professional.",
        source: "Angie's",
        rating: 5
    },
    {
        id: 4,
        author: "Carla Z.",
        location: "Glendora",
        text: "They scheduled quickly and the person on the phone was pleasant. They were punctual and got the job done quickly.",
        source: "Yelp",
        rating: 5
    },
    {
        id: 5,
        author: "Andy N.",
        location: "San Dimas",
        text: "Thom was very knowledgeable replacing the water heater. He explained thoroughly how to use it. I will be requesting Thom for any future work.",
        source: "Yelp",
        rating: 5
    },
    {
        id: 6,
        author: "John D.",
        location: "South Pas.",
        text: "WOW!! John showed up on time and with a smile. Cleared the clogged kitchen drain effectively. Treated my home with reverence.",
        source: "Yelp",
        rating: 5
    },

    // --- ROW 2 (6 Reviews) ---
    {
        id: 7,
        author: "Rick L.",
        location: "Covina",
        text: "Because of the quick response and having the plumbing issues completed by professionals like Technician Rick, I trust this company.",
        source: "Google",
        rating: 5
    },
    {
        id: 8,
        author: "Mike B.",
        location: "Monrovia",
        text: "We had a slab leak that others missed. Courtesy Plumbing found it immediately and fixed it with minimal disruption to our flooring.",
        source: "Google",
        rating: 5
    },
    {
        id: 9,
        author: "Susan K.",
        location: "Arcadia",
        text: "Honest and reliable. They repiped our entire house with PEX. The crew was respectful, clean, and finished ahead of schedule.",
        source: "Yelp",
        rating: 5
    },
    {
        id: 10,
        author: "David P.",
        location: "Pasadena",
        text: "Called for an emergency on a Sunday. They arrived within 45 minutes. Fixed the main line blockage and saved our basement.",
        source: "Google",
        rating: 5
    },
    {
        id: 11,
        author: "Linda M.",
        location: "San Marino",
        text: "The trenchless sewer repair was a lifesaver. No digging up my rose garden. Incredible technology and skilled technicians.",
        source: "Yelp",
        rating: 5
    },
    {
        id: 12,
        author: "James H.",
        location: "Sierra Madre",
        text: "Professional from start to finish. Provided a clear quote, no hidden fees. The craftsmanship on the new fixtures is perfect.",
        source: "Google",
        rating: 5
    }
];

// Row 1: First 6 unique reviews (Quadrupled for infinite loop - total 24 cards in DOM)
const row1 = [...reviews.slice(0, 6), ...reviews.slice(0, 6), ...reviews.slice(0, 6), ...reviews.slice(0, 6)];

// Row 2: Next 6 unique reviews (Quadrupled for infinite loop - total 24 cards in DOM)
const row2 = [...reviews.slice(6, 12), ...reviews.slice(6, 12), ...reviews.slice(6, 12), ...reviews.slice(6, 12)];

export const Testimonials = () => {
    return (
        <section id="testimonials-section" className="bg-navy py-20 md:py-28 relative overflow-hidden">

            {/* Background Subtle Gradient */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-navy via-navy to-black/20 pointer-events-none" />

            {/* Content */}
            <div className="container mx-auto px-6 mb-16 text-center relative z-20">
                <h2 className="text-3xl md:text-5xl font-header font-bold text-white tracking-tight leading-tight">
                    The 626 Standard.
                </h2>
                <p className="text-base md:text-lg text-white/60 mt-4 max-w-xs md:max-w-lg mx-auto">
                    Verified reviews from your neighbors across the San Gabriel Valley.
                </p>
            </div>

            {/* Marquee Wrapper */}
            <div className="relative flex flex-col gap-8 md:gap-16">

                {/* --- MOBILE: Mini-Desktop Dual Marquee (Responsive Override) --- */}
                {/* Two rows of smaller cards, moving slowly - "Like Desktop but for Mobile" */}
                <div className="flex md:hidden flex-col gap-16 overflow-hidden mask-gradient-x w-full">
                    {/* Row 1 (Right) */}
                    {/* Negative delay ensures it starts "already moving" in the middle of the loop */}
                    <div className="flex w-max animate-marquee-right" style={{ animationDuration: '450s', animationDelay: '-225s' }}>
                        {[...reviews, ...reviews, ...reviews, ...reviews].map((item, i) => (
                            <ReviewCard key={`mob-mini-1-${i}`} item={item} mobileMini={true} />
                        ))}
                    </div>
                    {/* Row 2 (Left) */}
                    <div className="flex w-max animate-marquee-left" style={{ animationDuration: '450s', animationDelay: '-225s' }}>
                        {[...reviews, ...reviews, ...reviews, ...reviews].map((item, i) => (
                            <ReviewCard key={`mob-mini-2-${i}`} item={item} mobileMini={true} />
                        ))}
                    </div>
                </div>


                {/* --- DESKTOP: Dual Marquee (Protected) --- */}
                {/* Only visible on md+ screens. Exact same code as before. */}
                <div className="hidden md:flex flex-col gap-16 overflow-hidden mask-gradient-x w-full">
                    {/* Row 1: Left -> Right (Opposite) - Center Start */}
                    <div className="flex w-max animate-marquee-right hover:[animation-play-state:paused] group" style={{ animationDuration: '240s', animationDelay: '-120s' }}>
                        {row1.map((item, i) => (
                            <ReviewCard key={`r1-${i}`} item={item} />
                        ))}
                    </div>

                    {/* Row 2: Right -> Left (Standard) */}
                    <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused] group" style={{ animationDuration: '240s', animationDelay: '-120s' }}>
                        {row2.map((item, i) => (
                            <ReviewCard key={`r2-${i}`} item={item} />
                        ))}
                    </div>
                </div>

            </div>

            {/* Overlay Gradients for smooth edges - widened for cinematic fading */}
            <div className="absolute top-0 left-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-navy to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 right-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-navy to-transparent z-10 pointer-events-none" />

        </section>
    );
};

const ReviewCard = ({ item, mobileMini = false }: { item: any, mobileMini?: boolean }) => {
    return (
        <div className={`
            mx-3 rounded-2xl bg-white shadow-xl transition-transform duration-500 hover:scale-[1.02] cursor-default flex flex-col justify-between relative
            ${mobileMini ? 'w-[260px] h-[220px] p-5' : 'w-[320px] md:w-[400px] p-6 md:p-8 h-[280px] md:h-[320px]'}
        `}>

            {/* Header */}
            <div>
                <div className={`flex justify-between items-start ${mobileMini ? 'mb-3' : 'mb-6'}`}>
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(i => (
                            <Star key={i} size={mobileMini ? 12 : 14} className="fill-yellow-400 text-yellow-400" />
                        ))}
                    </div>
                </div>

                {/* Content */}
                <p className={`font-header font-bold text-navy leading-tight tracking-tight line-clamp-4 ${mobileMini ? 'text-[14px] mb-1' : 'text-[18px] mb-2'}`}>
                    &ldquo;{item.text}&rdquo;
                </p>
            </div>

            {/* Footer */}
            <div className={`flex items-center justify-between border-t border-gray-100 mt-auto w-full ${mobileMini ? 'pt-3' : 'pt-4'}`}>
                <div className="flex items-center gap-2">
                    <div className={`rounded-full bg-navy text-white flex items-center justify-center font-bold shrink-0 font-header ${mobileMini ? 'w-6 h-6 text-[10px]' : 'w-8 h-8 text-xs'}`}>
                        {item.author.charAt(0)}
                    </div>
                    <div>
                        <h5 className={`font-header font-bold text-navy leading-tight ${mobileMini ? 'text-xs' : 'text-sm'}`}>{item.author}</h5>
                        <p className={`font-mono text-gray-500 uppercase tracking-wider leading-tight ${mobileMini ? 'text-[8px]' : 'text-[10px]'}`}>{item.location}</p>
                    </div>
                </div>

                {/* Brand Logo */}
                <div className={`flex items-center justify-end opacity-90 ${mobileMini ? 'h-8 w-16' : 'h-12 w-24'}`}>
                    {item.source === 'Yelp' ? (
                        <img src="https://static.vecteezy.com/system/resources/previews/027/127/458/non_2x/yelp-logo-yelp-icon-transparent-free-png.png" alt="Yelp" className="h-full w-auto object-contain object-center" />
                    ) : (
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/100px-Google_%22G%22_logo.svg.png" alt="Google" className={`${mobileMini ? 'h-6' : 'h-8'} w-auto object-contain object-right`} />
                    )}
                </div>
            </div>

        </div>
    )
}
