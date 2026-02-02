import { motion } from "framer-motion";
import Image from "next/image";

const partners = [
    { name: "InSinkErator", url: "https://seekvectorlogo.net/wp-content/uploads/2018/11/insinkerator-vector-logo.png" },
    { name: "Toto", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Toto-Logo.svg/800px-Toto-Logo.svg.png" },
    { name: "Bradford White", url: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f6/Bradford_White_logo.svg/800px-Bradford_White_logo.svg.png" },
    { name: "Moen", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Moen_logo_%28old%29.svg/800px-Moen_logo_%28old%29.svg.png" },
    { name: "Noritz", url: "https://upload.wikimedia.org/wikipedia/commons/a/ab/NORITZ_logo.png" },
    { name: "Takagi", url: "https://www.takagi.com/media/1892/Takagi-logo-400px.png" },
    { name: "Navien", url: "https://navien-production-3.s3-us-west-2.amazonaws.com/2022/04/03/21/15/19/dbf9f057-6e69-4bfd-a1ef-137cac8f3cca/navien-2021-3d-logo-about.png" },
    { name: "American Standard", url: "https://1000logos.net/wp-content/uploads/2021/06/American-Standard-Logo.png" },
    { name: "Grohe", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Grohe-logo.png/800px-Grohe-logo.png" },
    { name: "Rheem", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Rheem_logo.svg/800px-Rheem_logo.svg.png" },
];

export const TrustedPartners = () => {
    return (
        <section id="trusted-partners-section" className="py-24 bg-white border-b border-navy/5 overflow-hidden relative">
            {/* Header */}
            <div className="container mx-auto px-6 mb-12 text-center">
                <p className="text-red font-bold text-xs uppercase tracking-[0.2em] mb-4">
                    Trusted Manufacturers
                </p>
                <h3 className="text-3xl md:text-5xl font-header font-bold text-navy">
                    Brands We Service
                </h3>
            </div>

            {/* Marquee Container */}
            <div className="relative flex w-full">
                {/* Gradient Masks (White) */}
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

                {/* Animated Track */}
                <motion.div
                    className="flex items-center gap-8 md:gap-24 whitespace-nowrap"
                    animate={{ x: "-50%" }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 80, // Cinematic slow speed
                    }}
                    style={{ width: "max-content" }}
                >
                    {/* Triple loop for seamless infinite scroll on wide screens */}
                    {[...partners, ...partners, ...partners].map((partner, index) => (
                        <div
                            key={`${partner.name}-${index}`}
                            className="relative w-20 h-12 md:w-48 md:h-24 flex items-center justify-center hover:scale-110 transition-transform duration-300 group cursor-pointer"
                        >
                            <img
                                src={partner.url}
                                alt={partner.name}
                                className="max-w-full max-h-full object-contain"
                            />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
