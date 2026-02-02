import { motion } from "framer-motion";
import { ArrowRight, Flame, Droplets, Search, Wrench, Video, Pipette } from "lucide-react";

const services = [
    {
        id: "tankless",
        title: "Tankless Water Heaters",
        icon: Flame,
        description: "Upgrade to endless hot water and energy efficiency. Expert installation of Navien, Noritz, and Rinnai systems.",
    },
    {
        id: "hydro-jetting",
        title: "Hydro Jetting & Drains",
        icon: Droplets,
        description: "Blast away stubborn clogs and tree roots with high-pressure precision cleaning. Restores full flow.",
    },
    {
        id: "sewer-inspection",
        title: "Sewer Line Inspection",
        icon: Video,
        description: "Diagnostic video scans to pinpoint breaks or blockages underground before digging. Save time and money.",
    },
    {
        id: "gas-lines",
        title: "Gas Line Services",
        icon: Flame, // Reusing flame or finding a better match if available, keeping it simple
        description: "Leak detection, repair, and new line installation for BBQs, dryers, and pools. Safety certified.",
    },
    {
        id: "leak-detection",
        title: "Electronic Leak Detection",
        icon: Search,
        description: "Advanced non-invasive technology to locate slab leaks and hidden pipe failures instantly.",
    },
    {
        id: "pipe-lining",
        title: "Trenchless Pipe Lining",
        icon: Pipette,
        description: "Restore damaged sewer pipes without destroying your landscape using CIPP structural liners.",
    },
];

export const ServiceDecks = () => {
    return (
        <section className="py-24 bg-white text-navy">
            <div className="container mx-auto px-6 md:px-12">
                <h3 className="text-red font-accent italic text-2xl mb-8 text-center">Our Expertise</h3>
                <h2 className="text-4xl md:text-5xl font-header font-bold text-center mb-16">Precision Plumbing Solutions</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-navy/10 border border-navy/10">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            className="relative bg-white p-10 group hover:bg-gray-50 transition-colors duration-500 overflow-hidden"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                        >
                            <div className="absolute top-0 left-0 w-1 h-0 bg-red group-hover:h-full transition-all duration-500 ease-in-out" />

                            <div className="mb-6 text-navy/80 group-hover:text-red transition-colors duration-300">
                                <service.icon size={40} strokeWidth={1.5} />
                            </div>

                            <h3 className="text-xl font-header font-bold mb-4">{service.title}</h3>
                            <p className="font-body text-gray-600 mb-8 leading-relaxed text-sm">
                                {service.description}
                            </p>

                            <a href="#" className="inline-flex items-center gap-2 font-header font-bold text-xs tracking-wide text-red group-hover:translate-x-2 transition-transform duration-300 uppercase">
                                Learn More <ArrowRight size={14} />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
