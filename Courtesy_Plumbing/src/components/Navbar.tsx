import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Phone } from "lucide-react";
import { useState } from "react";

export const Navbar = () => {
    const { scrollY } = useScroll();
    const [isDarkText, setIsDarkText] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (typeof window !== "undefined") {
            // Get section positions
            const trustedSection = document.getElementById("trusted-partners-section");
            const testimonialsSection = document.getElementById("testimonials-section");
            const covinaSection = document.getElementById("covina-hq-section");
            const contactSection = document.getElementById("contact-section");

            // Default defaults if not found (high number so logic fails safely to default theme)
            const trustedTop = trustedSection ? trustedSection.offsetTop - 50 : 99999;
            const testimonialsTop = testimonialsSection ? testimonialsSection.offsetTop - 50 : 99999;
            const covinaTop = covinaSection ? covinaSection.offsetTop - 50 : 99999;
            const contactTop = contactSection ? contactSection.offsetTop - 50 : 99999;

            // Logic: Blue Text (isDarkText = true) on White/Light Backgrounds

            // Zone 1: From "Trusted Partners" (White) down to "Testimonials" (Navy)
            const inWhiteContentZone = latest > trustedTop && latest < testimonialsTop;

            // Zone 2: From "Covina HQ" (Map) down to "Contact Form" (Navy)
            // CRITICAL: Must revert to White Text when we hit Contact Form
            // Added safe check: if we are near bottom of page (within 100px of max scroll), force FALSE (White Text)
            const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;
            const inMapZone = (latest > covinaTop && latest < contactTop) && !isAtBottom;

            const shouldBeDark = inWhiteContentZone || inMapZone;

            // Debugging log (optional, remove in prod)
            // console.log({ latest, trustedTop, testimonialsTop, covinaTop, contactTop, inWhiteContentZone, inMapZone, shouldBeDark });

            setIsDarkText(shouldBeDark);
        }
    });

    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-40 px-6 py-6 md:px-12 flex items-center justify-between transition-colors duration-500"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2.0, duration: 0.8, ease: "easeOut" }}
        >
            {/* Logo Area */}
            <div className="flex items-center gap-2">
                <span className={`font-header font-bold text-xl md:text-2xl tracking-tighter uppercase transition-colors duration-500 ${isDarkText ? "text-navy" : "text-white"
                    }`}>
                    Courtesy<span className={`transition-colors duration-500 ${isDarkText ? "text-navy" : "text-red"
                        }`}>Plumbing</span>
                </span>
            </div>

            {/* Desktop Links */}
            <div className={`hidden md:flex items-center gap-8 font-body text-sm font-medium tracking-wide transition-colors duration-500 ${isDarkText ? "text-navy" : "text-white"
                }`}>
                <a href="#" className="hover:text-red transition-colors duration-300">Services</a>
                <a href="#" className="hover:text-red transition-colors duration-300">Heritage</a>
                <a href="#" className="hover:text-red transition-colors duration-300">Projects</a>
            </div>

            {/* CTA */}
            <a
                href="tel:626-967-0131"
                className={`flex items-center gap-2 px-5 py-2 rounded-sm font-header font-bold text-sm tracking-wide transition-all duration-500 ${isDarkText
                    ? "bg-navy text-white hover:bg-red"
                    : "bg-red text-white hover:bg-white hover:text-navy"
                    }`}
            >
                <Phone size={16} />
                <span className="hidden md:inline">626-967-0131</span>
                <span className="md:hidden">Call</span>
            </a>
        </motion.nav>
    );
};
