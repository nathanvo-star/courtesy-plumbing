import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const Preloader = ({ onComplete }: { onComplete: () => void }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const duration = 1500; // 1.5 seconds
        const intervalTime = 15; // Update every 15ms for smooth counting
        const steps = duration / intervalTime;
        const increment = 100 / steps;

        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= 100) {
                setCount(100);
                clearInterval(timer);
                setTimeout(onComplete, 200); // Short delay before exit
            } else {
                setCount(Math.floor(current));
            }
        }, intervalTime);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-red text-white overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{
                opacity: 0,
                scale: 1.1,
                filter: "brightness(2)",
                transition: { duration: 0.8, ease: "easeInOut" }
            }}
        >
            {/* Solid Red Background */}
            <div className="absolute inset-0 bg-red" />

            {/* Counter */}
            <div className="relative z-10 flex flex-col items-center">
                <motion.div
                    className="relative"
                    animate={{
                        x: [0, -2, 2, 0],
                        filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"],
                    }}
                    transition={{
                        duration: 0.2,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "linear",
                        repeatDelay: 0.5
                    }}
                >
                    <motion.span
                        className="text-8xl md:text-9xl font-mono font-bold tabular-nums tracking-tighter block"
                        animate={{
                            opacity: [1, 0.8, 1],
                        }}
                        transition={{
                            duration: 0.1,
                            repeat: Infinity,
                        }}
                    >
                        {count}%
                    </motion.span>
                </motion.div>

                {/* Loading Bar */}
                <div className="mt-6 h-1 w-64 bg-black/20 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                        initial={{ width: "0%" }}
                        animate={{ width: `${count}%` }}
                        transition={{ duration: 0.1, ease: "linear" }}
                    />
                </div>

                <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] opacity-60">System Initialization</p>
            </div>

            {/* White Flash Overlay for Exit (The "White-Out") */}
            <motion.div
                className="absolute inset-0 bg-white pointer-events-none"
                initial={{ opacity: 0 }}
                exit={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
            />
        </motion.div>
    );
};
