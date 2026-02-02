"use client";

import { motion } from "framer-motion";
import { Send, Phone, Mail, ArrowRight } from "lucide-react";

export const ContactForm = () => {
    return (
        <section id="contact-section" className="py-24 md:py-32 bg-navy text-white relative overflow-hidden">

            {/* Radial Glow - Weakened to reduce blue wash */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/2" />

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="grid lg:grid-cols-12 gap-10 md:gap-16 lg:gap-24 items-start">

                    {/* Left Column: The "Brief" */}
                    <div className="lg:col-span-5 flex flex-col pt-4">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="mb-12"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-[2px] w-12 bg-red-600" />
                                <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/90">System Initialization</span>
                            </div>

                            <h2 className="text-5xl md:text-6xl font-header font-bold leading-tight mb-8">
                                Ready for <br />
                                <span className="text-white relative">
                                    Precision.
                                    <svg className="absolute -bottom-2 left-0 w-full h-3 text-red-600" viewBox="0 0 100 10" preserveAspectRatio="none">
                                        <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                                    </svg>
                                </span>
                            </h2>

                            <p className="text-xl text-gray-200 font-light max-w-md leading-relaxed">
                                Initiate a service request sequence. Our elite technicians stand ready to deploy 24/7 for rapid diagnostic and repair.
                            </p>
                        </motion.div>

                        {/* Contact Intel */}
                        <div className="space-y-8 mt-auto border-l-2 border-white/20 pl-8">
                            <div className="group cursor-pointer">
                                <span className="block text-xs font-mono uppercase text-gray-400 mb-1 tracking-wider">Emergency Line</span>
                                <a href="tel:626-967-0131" className="text-3xl font-header font-bold text-white group-hover:text-red-500 transition-colors flex items-center gap-4">
                                    626-967-0131
                                    <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                </a>
                            </div>

                            <div className="group cursor-pointer">
                                <span className="block text-xs font-mono uppercase text-gray-400 mb-1 tracking-wider">Direct Comms</span>
                                <a href="mailto:service@courtesyplumbers.com" className="text-xl font-header text-gray-300 group-hover:text-white transition-colors">
                                    service@courtesyplumbers.com
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: The "HUD" Grid Form - High Contrast Edition */}
                    <div className="lg:col-span-7">
                        <motion.form
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-navy-900/50 backdrop-blur-md border-l-4 border-l-red-600 border-y border-r border-white/10 p-8 md:p-12 pl-10 md:pl-14 rounded-r-3xl relative group shadow-2xl"
                        >

                            <h3 className="font-mono text-sm uppercase tracking-widest text-red-500 mb-10 flex items-center gap-3 font-bold">
                                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.8)]" />
                                Request Parameters
                            </h3>

                            <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-8 md:mb-12">
                                <div className="space-y-2 relative group/input">
                                    {/* High Contrast Label */}
                                    <label className="text-xs font-mono uppercase tracking-wider text-blue-100 font-semibold group-focus-within/input:text-red-500 transition-colors">Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-transparent border-b border-white/30 py-4 text-white text-lg font-header focus:outline-none focus:border-red-500 transition-colors placeholder:text-white/50"
                                        placeholder="John Doe"
                                    />
                                    <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-red-600 transition-all duration-500 group-focus-within/input:w-full box-shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
                                </div>

                                <div className="space-y-2 relative group/input">
                                    <label className="text-xs font-mono uppercase tracking-wider text-blue-100 font-semibold group-focus-within/input:text-red-500 transition-colors">Phone</label>
                                    <input
                                        type="tel"
                                        className="w-full bg-transparent border-b border-white/30 py-4 text-white text-lg font-header focus:outline-none focus:border-red-500 transition-colors placeholder:text-white/50"
                                        placeholder="(626) 555-0123"
                                    />
                                    <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-red-600 transition-all duration-500 group-focus-within/input:w-full" />
                                </div>
                            </div>

                            <div className="space-y-2 relative group/input mb-8 md:mb-12">
                                <label className="text-xs font-mono uppercase tracking-wider text-blue-100 font-semibold group-focus-within/input:text-red-500 transition-colors">Email</label>
                                <input
                                    type="email"
                                    className="w-full bg-transparent border-b border-white/30 py-4 text-white text-lg font-header focus:outline-none focus:border-red-500 transition-colors placeholder:text-white/50"
                                    placeholder="john@example.com"
                                />
                                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-red-600 transition-all duration-500 group-focus-within/input:w-full" />
                            </div>

                            <div className="space-y-2 relative group/input mb-8 md:mb-12">
                                <label className="text-xs font-mono uppercase tracking-wider text-blue-100 font-semibold group-focus-within/input:text-red-500 transition-colors">How can we help?</label>
                                <textarea
                                    rows={1}
                                    className="w-full bg-transparent border-b border-white/30 py-4 text-white text-lg font-header focus:outline-none focus:border-red-500 transition-colors placeholder:text-white/50 resize-none overflow-hidden"
                                    placeholder="Describe your plumbing issue..."
                                />
                                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-red-600 transition-all duration-500 group-focus-within/input:w-full" />
                            </div>

                            <button
                                type="button"
                                className="w-full group relative overflow-hidden bg-white text-navy font-bold uppercase tracking-widest py-6 px-8 hover:text-white transition-colors duration-300 shadow-lg hover:shadow-red-900/20"
                            >
                                <div className="absolute inset-0 w-0 bg-red-600 transition-all duration-[250ms] ease-out group-hover:w-full" />
                                <span className="relative z-10 flex items-center justify-between">
                                    Initiate Service
                                    <Send size={18} className="transition-transform group-hover:translate-x-1" />
                                </span>
                            </button>

                        </motion.form>
                    </div>

                </div>
            </div>
        </section>
    );
};
