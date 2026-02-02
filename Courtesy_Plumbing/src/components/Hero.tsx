import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export const Hero = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Physics-based smoothing for mobile "weight"
    const smoothProgress = useSpring(scrollYProgress, {
        damping: 15,
        stiffness: 100,
        mass: 0.5
    });

    const yBackground = useTransform(smoothProgress, [0, 1], ["0%", "50%"]);
    const opacityContent = useTransform(smoothProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={containerRef} className="relative h-[700px] md:h-screen w-full overflow-hidden bg-navy flex items-center justify-center">
            {/* Background Video/Image with Parallax */}
            <motion.div
                style={{ y: yBackground }}
                className="absolute inset-0 z-0 will-change-transform"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-navy/30 via-navy/60 to-navy/90 z-10" /> {/* Gradient Overlay */}
                <Image
                    src="/courtesy-hero-new.webp"
                    alt="Courtesy Plumbing Team"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="100vw"
                    quality={90}
                />
            </motion.div>

            {/* Content Container */}
            <motion.div
                style={{ opacity: opacityContent }}
                className="relative z-20 text-center px-4"
            >
                {/* 24/7 Pulse Badge - Lead Gen Hook */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="inline-flex items-center gap-2 bg-red/10 border border-red/20 rounded-full px-4 py-1 mb-8 backdrop-blur-sm"
                >
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red"></span>
                    </span>
                    <span className="text-red font-bold text-xs uppercase tracking-widest">24/7 Emergency Service Available</span>
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-7xl font-header font-extrabold text-white tracking-tight leading-tight mb-4 drop-shadow-lg"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                >
                    A Legacy of Excellence
                    <br />
                    <span className="text-red italic font-accent">in Every Drop.</span>
                </motion.h1>

                <motion.p
                    className="font-header font-semibold text-lg md:text-xl text-gray-200 mb-8 tracking-wide max-w-2xl mx-auto drop-shadow-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                >
                    Courtesy is more than our name—it’s our standard. Fully licensed & bonded plumbing experts serving the San Gabriel Valley since 1970.
                </motion.p>

                <motion.div
                    className="flex flex-col md:flex-row items-center justify-center gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0, duration: 0.6 }}
                >
                    <button className="bg-red text-white px-8 py-4 font-header font-bold text-sm tracking-widest uppercase hover:bg-white hover:text-navy transition-colors duration-300 shadow-xl shadow-red/20">
                        Schedule Service
                    </button>
                    <span className="text-white/60 text-xs font-medium tracking-wider uppercase">
                        Lic. #1016116 • Bonded • Insured
                    </span>
                </motion.div>
            </motion.div>

            {/* Social Proof - Bottom Right (Floating, No Box) */}
            {/* Social Proof - Bottom Right (Floating, No Box) */}
            {/* Social Proof - Bottom Right (Floating, No Box) */}
            {/* Social Proof - Bottom Right (Floating, No Box) */}
            <motion.div
                className="absolute bottom-10 md:bottom-12 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-auto md:right-12 z-30 flex items-center justify-center w-full md:w-auto gap-6 md:gap-16"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
            >
                {/* Google */}
                <div className="flex flex-col md:flex-row items-center gap-1 md:gap-4 group translate-y-2">
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/100px-Google_%22G%22_logo.svg.png"
                        alt="Google"
                        className="w-8 h-8 md:w-10 md:h-10 object-contain drop-shadow-md mb-1 md:mb-0"
                    />
                    <div className="flex flex-col items-center md:items-start">
                        <span className="text-white font-header font-bold text-xl md:text-4xl leading-none shadow-black/50 drop-shadow-md">4.8</span>
                        <span className="text-white/80 text-[10px] md:text-xs uppercase tracking-wider font-semibold md:ml-1 text-center md:text-left">350+ Reviews</span>
                    </div>
                </div>

                {/* Yelp (Burst Only) */}
                <div className="flex flex-col md:flex-row items-center gap-1 md:gap-4 group translate-y-2">
                    <img
                        src="https://static.vecteezy.com/system/resources/previews/027/127/458/non_2x/yelp-logo-yelp-icon-transparent-free-png.png"
                        alt="Yelp"
                        className="w-10 h-10 md:w-14 md:h-14 object-contain drop-shadow-md mb-1 md:mb-0"
                    />
                    <div className="flex flex-col items-center md:items-start">
                        <span className="text-white font-header font-bold text-xl md:text-4xl leading-none shadow-black/50 drop-shadow-md">4.8</span>
                        <span className="text-white/80 text-[10px] md:text-xs uppercase tracking-wider font-semibold md:ml-1 text-center md:text-left">400+ Reviews</span>
                    </div>
                </div>

                {/* BBB (Torch Only - Cropped) */}
                <div className="flex flex-col md:flex-row items-center gap-1 md:gap-4 group translate-y-2">
                    <div className="w-8 h-8 md:w-12 md:h-12 relative overflow-hidden flex justify-center mb-1 md:mb-0">
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/e/eb/Better_Business_Bureau.svg"
                            alt="BBB"
                            className="absolute top-0 w-full h-[160%] max-w-none object-cover object-top brightness-0 invert drop-shadow-md"
                        />
                    </div>
                    <div className="flex flex-col items-center md:items-start">
                        <span className="text-white font-header font-bold text-xl md:text-4xl leading-none shadow-black/50 drop-shadow-md">A+</span>
                        <span className="text-white/80 text-[10px] md:text-xs uppercase tracking-wider font-semibold md:ml-1 text-center md:text-left">Business Rating</span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};
