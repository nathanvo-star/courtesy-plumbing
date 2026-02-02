"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, CheckCircle2, MapPin, Wrench, Calendar, ShieldCheck } from "lucide-react";

// Mock Data with "Service Context" for that Home Services feel
const REVIEWS = {
    google: {
        score: 4.8,
        count: "1,187",
        items: [
            {
                id: "g1",
                author: "Richard Smiarowski",
                location: "Covina, CA",
                service: "Emergency Leak Repair",
                date: "3 days ago",
                text: "Johnny did a great job – solved my problem. Professional, clean, and efficient. Exactly what you want in a plumber.",
                verified: true,
                ticketId: "#SR-8921"
            },
            {
                id: "g2",
                author: "Polly Bowen",
                location: "West Covina, CA",
                service: "Water Heater Install",
                date: "8 days ago",
                text: "Aaron and Jacob were awesome! Very professional, knowledgeable, and friendly. So happy with the service we got today.",
                verified: true,
                ticketId: "#SR-4420"
            },
            {
                id: "g3",
                author: "Ken Hunt",
                location: "San Dimas, CA",
                service: "Drain Cleaning",
                date: "9 days ago",
                text: "Called after 6pm and the company sent out a professional plumber, Jack Bell. He fixed our leak within 30 mins. World class service.",
                verified: true,
                ticketId: "#SR-1102"
            }
        ]
    },
    yelp: {
        score: 4.7,
        count: "Verified Reviews",
        items: [
            {
                id: "y1",
                author: "Sarah L.",
                location: "Azusa, CA",
                service: "Hydro Jetting",
                date: "2 weeks ago",
                text: "Courtesy Plumbing saved us during a holiday weekend. The technician was polite, wore shoe covers, and fixed the drain instantly.",
                verified: true,
                ticketId: "#SR-3391"
            },
            {
                id: "y2",
                author: "Mike T.",
                location: "Glendora, CA",
                service: "Pipe Inspection",
                date: "1 month ago",
                text: "Honest pricing and no upsells. They treated my home with respect and explained everything clearly. Highly recommend.",
                verified: true,
                ticketId: "#SR-5521"
            },
            {
                id: "y3",
                author: "Jessica R.",
                location: "Covina, CA",
                service: "Routine Maintenance",
                date: "1 month ago",
                text: "I've used them for 10 years. From water heaters to simple clogs, they are the only plumbers I trust in Covina.",
                verified: true,
                ticketId: "#SR-9912"
            }
        ]
    }
};

function ServiceTicketCard({ review, index }: { review: any; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-[#0f172a] border border-white/5 rounded-lg overflow-hidden hover:border-white/10 transition-colors duration-300"
        >
            {/* Status Bar Top */}
            <div className="h-1 w-full bg-gradient-to-r from-blue-500 to-cyan-400 opacity-50 group-hover:opacity-100 transition-opacity" />

            <div className="p-6 flex flex-col h-full">
                {/* Header: Service Ticker */}
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                        <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs font-mono rounded border border-blue-500/20 flex items-center gap-1.5">
                            <Wrench className="w-3 h-3" />
                            {review.service}
                        </span>
                        <span className="text-white/20 text-xs font-mono">{review.ticketId}</span>
                    </div>
                    <div className="flex text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                    </div>
                </div>

                {/* Body */}
                <p className="text-white/90 text-sm leading-relaxed mb-6 font-medium">
                    "{review.text}"
                </p>

                {/* Footer: User Data */}
                <div className="mt-auto border-t border-white/5 pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center text-xs font-bold text-white ring-1 ring-white/10">
                            {review.author.charAt(0)}
                        </div>
                        <div>
                            <div className="text-sm font-bold text-white">{review.author}</div>
                            <div className="flex items-center gap-1 text-[10px] text-white/50 uppercase tracking-wider">
                                <MapPin className="w-3 h-3" /> {review.location}
                            </div>
                        </div>
                    </div>

                    {/* Timestamp Badge */}
                    <div className="flex items-center gap-1.5 text-xs text-white/40 bg-white/5 px-2 py-1 rounded">
                        <Calendar className="w-3 h-3" />
                        {review.date}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export const CustomerReviews = () => {
    const [activeTab, setActiveTab] = useState<"google" | "yelp">("google");

    return (
        <section className="relative py-24 bg-[#020617] border-y border-white/5">
            {/* Background Grid - Engineering Vibe */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
            />

            <div className="container mx-auto px-6 relative z-10 w-full max-w-7xl">

                {/* Dashboard Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 pb-8 border-b border-white/5">
                    <div>
                        <div className="flex items-center gap-2 mb-2 text-blue-500 font-mono text-xs uppercase tracking-widest">
                            <ShieldCheck className="w-4 h-4" />
                            Client Satisfaction Metrics
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                            Service Performance
                        </h2>
                    </div>

                    {/* SaaS Toggle */}
                    <div className="flex p-1 bg-white/5 rounded-lg border border-white/5">
                        {(["google", "yelp"] as const).map((platform) => (
                            <button
                                key={platform}
                                onClick={() => setActiveTab(platform)}
                                className={`
                                    flex items-center gap-3 px-5 py-2.5 rounded-md text-sm font-medium transition-all
                                    ${activeTab === platform ? "bg-white/10 text-white shadow-sm ring-1 ring-white/10" : "text-white/50 hover:text-white/80"}
                                `}
                            >
                                {platform === "google" ? "Google" : "Yelp"}
                                <span className={`px-1.5 py-0.5 rounded text-xs font-bold ${activeTab === platform ? "bg-green-500/20 text-green-400" : "bg-white/10 text-white/40"}`}>
                                    {REVIEWS[platform].score}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Service Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {REVIEWS[activeTab].items.map((review, i) => (
                            <ServiceTicketCard key={review.id} review={review} index={i} />
                        ))}
                    </AnimatePresence>
                </div>

                {/* Bottom Stats Scroller / Footer */}
                <div className="mt-12 flex flex-col md:flex-row items-center justify-between text-white/40 text-sm font-mono border-t border-white/5 pt-8">
                    <div>
                        Current Status: <span className="text-green-400">● Operational</span>
                    </div>
                    <div>
                        <a href="https://www.google.com/search?q=courtesy+plumbing+reviews" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                            View Full Report <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
};

// Start icon helper
function ArrowUpRight({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M7 7h10v10" />
            <path d="M7 17 17 7" />
        </svg>
    );
}
