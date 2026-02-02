"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { useState } from "react";
import dynamic from 'next/dynamic';
import { DeploymentZone } from "../types";

// Dynamically import the Map component with no SSR
const LeafletMap = dynamic(() => import("./LeafletMap"), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-[#cad2d3] animate-pulse" />
});

const deploymentZones: DeploymentZone[] = [
    { id: "covina", name: "Covina (HQ)", coordinates: [34.0900, -117.8903], dispatchTime: "12-18 MINS" },
    { id: "west-covina", name: "West Covina", coordinates: [34.0686, -117.9390], dispatchTime: "15-22 MINS" },
    { id: "arcadia", name: "Arcadia", coordinates: [34.1397, -118.0353], dispatchTime: "25-35 MINS" },
    { id: "glendora", name: "Glendora", coordinates: [34.1361, -117.8653], dispatchTime: "20-28 MINS" },
    { id: "duarte", name: "Duarte", coordinates: [34.1394, -117.9773], dispatchTime: "28-38 MINS" },
    { id: "san-dimas", name: "San Dimas", coordinates: [34.1067, -117.8067], dispatchTime: "22-30 MINS" },
    { id: "azusa", name: "Azusa", coordinates: [34.1336, -117.9076], dispatchTime: "24-32 MINS" },
    { id: "baldwin-park", name: "Baldwin Park", coordinates: [34.0853, -117.9609], dispatchTime: "18-26 MINS" },
    { id: "la-verne", name: "La Verne", coordinates: [34.1008, -117.7678], dispatchTime: "25-35 MINS" },
    { id: "ontario", name: "Ontario", coordinates: [34.0633, -117.6509], dispatchTime: "45-55 MINS" },
    { id: "pasadena", name: "Pasadena", coordinates: [34.1478, -118.1445], dispatchTime: "35-45 MINS" },
    { id: "rancho", name: "Rancho Cucamonga", coordinates: [34.1064, -117.5931], dispatchTime: "50-60 MINS" },
    { id: "diamond-bar", name: "Diamond Bar", coordinates: [34.0286, -117.8103], dispatchTime: "30-40 MINS" },
    { id: "montclair", name: "Montclair", coordinates: [34.0775, -117.6898], dispatchTime: "40-50 MINS" },
    { id: "brea", name: "Brea", coordinates: [33.9167, -117.9001], dispatchTime: "35-45 MINS" },
];

export const CovinaHQ = () => {
    const [activeZone, setActiveZone] = useState<DeploymentZone | null>(null);

    // Animation variants
    const cardVariants = {
        hidden: { opacity: 0, x: -30, filter: "blur(10px)" },
        visible: {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8 }
        },
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.05, delayChildren: 0.4 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0 },
    };

    return (
        <section id="covina-hq-section" className="relative h-auto md:h-[850px] w-full overflow-hidden bg-white flex flex-col md:block">
            {/* Top/Bottom Depth Shadows for "Physical Layer" Feel - Desktop Only */}
            <div className="hidden md:block absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/10 to-transparent z-20 pointer-events-none" />
            <div className="hidden md:block absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/10 to-transparent z-20 pointer-events-none" />

            {/* Interactable Map Layer */}
            {/* Mobile: Top 55% of screen / Desktop: Full Background */}
            <div className="relative w-full h-[55vh] md:h-auto md:absolute md:inset-0 z-0 order-1 md:order-none">
                <LeafletMap activeZone={activeZone} />

                {/* CSS Filter Overlay to achieve the "Blue/Gray Dashboard" look */}

                {/* ACTIVE HOT SPOT RENDERING - OVERLAY ON TOP OF MAP */}
                {/* Note: In a real map, we'd use Leaflet Markers. But to keep the custom pulse animation and overlay text, 
                    we can just overlay this div on top of the center of the screen if we assume the map centers on the target.
                    
                    Since we are flyTo-ing the center, the "Active Zone" is effectively ALWAYS the center of the screen 
                    (after the animation completes). 
                    
                    However, during the animation, it might drift. 
                    Using a fixed center overlay is the most "HUD" like approach. It represents the "Target Reticle".
                */}

                <AnimatePresence mode="wait">
                    {activeZone && (
                        <div
                            key={activeZone.id}
                            className="absolute z-[9999] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                        >
                            {/* Pulse Animation */}
                            <div className="relative flex items-center justify-center w-24 h-24">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-red opacity-10 animate-[ping_2s_ease-out_infinite]"></span>
                                <span className="absolute inline-flex h-1/2 w-1/2 rounded-full bg-red opacity-20 animate-[ping_2s_ease-out_infinite_400ms]"></span>
                                <motion.span
                                    className="relative inline-flex rounded-full h-2 w-2 bg-red ring-4 ring-white shadow-xl"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                ></motion.span>
                            </div>

                            {/* TOOLTIP: Estimated Dispatch */}
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                animate={{ opacity: 1, y: -20, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max pointer-events-auto"
                            >
                                <div className="bg-white/90 backdrop-blur-md border border-navy/10 rounded-lg p-3 shadow-lg flex flex-col items-center">
                                    <div className="flex items-center gap-2 text-navy text-[10px] font-bold uppercase tracking-widest mb-1">
                                        <Clock size={10} className="text-red" /> Estimated Dispatch
                                    </div>
                                    <div className="text-navy font-header font-black text-lg leading-none">
                                        {activeZone.dispatchTime}
                                    </div>
                                    {/* Triangle Pointer */}
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-white/90 backdrop-blur-md" />
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>

            {/* Visual texture overlay - Desktop Only mainly */}
            <div className="hidden md:block absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-multiply pointer-events-none z-10" />

            {/* Floating "Milk Glass" Command Card */}
            {/* Mobile: Bottom Block / Desktop: Floating Card */}
            <div className="relative w-full h-auto order-2 md:absolute md:top-1/2 md:-translate-y-1/2 md:left-24 md:z-30 md:w-full md:max-w-xl md:pointer-events-none md:bg-transparent bg-white">
                <motion.div
                    className="relative bg-white md:bg-white/40 backdrop-blur-[30px] border-t md:border border-navy/10 p-8 md:p-12 shadow-2xl rounded-none md:rounded-sm overflow-hidden pointer-events-auto"
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {/* Razor-thin Navy Border Overlay */}
                    <div className="absolute inset-0 border-[0.5px] border-navy/10 pointer-events-none rounded-sm hidden md:block" />

                    {/* Header - Compact for Mobile "Game Boy" feel */}
                    <div className="mb-2 md:mb-8 relative z-10">
                        <div className="flex items-center gap-2 md:gap-3 mb-1 md:mb-3">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red"></span>
                            </span>
                            <h4 className="font-header font-bold text-[8px] md:text-[10px] tracking-[0.25em] uppercase text-navy/60">
                                626 Deployment Command
                            </h4>
                        </div>
                        <h3 className="text-2xl md:text-5xl font-header font-extrabold text-navy leading-[0.9] tracking-tight mb-1 md:mb-2">
                            PILOT&apos;S <br /> DASHBOARD
                        </h3>

                        <p className="text-navy/70 font-body text-xs md:text-sm font-medium tracking-wide mb-2 md:mb-0">
                            Select location to calculate dispatch time.
                        </p>
                    </div>

                    {/* City List - 3 Columns for Mobile Compactness */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-3 gap-x-1 gap-y-1 md:gap-x-2 md:gap-y-2 mb-4 md:mb-10 relative z-10"
                    >
                        {deploymentZones.map((zone) => (
                            <motion.button
                                key={zone.id}
                                type="button"
                                variants={itemVariants}
                                onClick={() => setActiveZone(zone)}
                                onMouseEnter={() => setActiveZone(zone)}
                                className={`flex items-center gap-1 md:gap-2 group cursor-pointer p-1.5 md:p-1 -ml-1 rounded-sm transition-all duration-300 w-full text-left ${activeZone?.id === zone.id ? "bg-navy/5 md:bg-white/60 shadow-sm" : "hover:bg-navy/5 md:hover:bg-white/40"}`}
                            >
                                <div className={`w-1 h-1 md:w-1 md:h-1 rounded-full transition-all duration-300 ${activeZone?.id === zone.id ? "bg-red scale-150" : "bg-red/40 group-hover:bg-red"}`} />
                                <span className={`font-body text-[10px] md:text-sm font-medium transition-colors duration-300 truncate ${activeZone?.id === zone.id ? "text-navy font-bold" : "text-navy/70 group-hover:text-navy"}`}>
                                    {zone.name.replace(" (HQ)", "")}
                                </span>
                            </motion.button>
                        ))}
                    </motion.div>

                    {/* CTA */}
                    <div className="relative z-10 pt-6 border-t border-navy/5">
                        <a
                            href="https://www.google.com/maps/dir//601+E+Edna+Pl,+Covina,+CA+91723"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-3 text-red font-header font-bold text-xs tracking-[0.15em] uppercase group"
                        >
                            Initiate Deployment Sequence
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
