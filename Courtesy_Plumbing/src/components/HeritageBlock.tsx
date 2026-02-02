import { motion } from "framer-motion";

export const HeritageBlock = () => {
    return (
        <section id="heritage-section" className="relative py-24 md:py-32 bg-white text-navy overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    {/* Text Content */}
                    <div>
                        <motion.h4
                            className="text-red font-accent italic text-xl mb-4"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            Since 1970
                        </motion.h4>
                        <motion.h2
                            className="text-4xl md:text-5xl font-header font-bold mb-8 leading-tight text-navy"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            &quot;Our Aim Is In <br /> Our Name.&quot;
                        </motion.h2>
                        <motion.div
                            className="space-y-6 font-body text-gray-600 leading-relaxed text-lg"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            <p>
                                At Courtesy Plumbing, we don’t just fix pipes—we restore peace of mind. For over 50 years, the San Gabriel Valley has trusted our family to treat their homes with the same respect we treat our own.
                            </p>
                            <p>
                                From <strong>emergency repairs at 2 AM</strong> to complex sewer line replacements, our licensed experts deliver precision workmanship without the sales pitch. We are the backbone of Covina plumbing.
                            </p>

                            {/* Trust/Authority Block */}
                            <div className="flex flex-col gap-2 py-4 border-l-4 border-red pl-6 mt-8 bg-gray-50/50 rounded-r-md">
                                <span className="font-header font-bold text-navy uppercase tracking-wider text-sm flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-red"></span> Family-Owned & Operated
                                </span>
                                <span className="font-header font-bold text-navy uppercase tracking-wider text-sm flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-red"></span> Licensed (#1016116) & Bonded
                                </span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Team Image - Clean Display */}
                    <div className="relative">
                        <motion.div
                            className="aspect-[4/3] relative rounded-sm overflow-hidden flex flex-col justify-end group shadow-2xl"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <img
                                src="/courtesy-team-enhanced.png"
                                alt="Courtesy Plumbing Team & Fleet"
                                className="w-full h-full object-cover object-center shadow-md"
                            />
                            {/* Subtle Border/Inset if needed, or just clean image */}
                            <div className="absolute inset-0 border border-navy/10 pointer-events-none" />
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};
