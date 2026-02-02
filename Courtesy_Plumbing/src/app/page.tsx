"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { HeritageBlock } from "@/components/HeritageBlock";
import { ServiceDecks } from "@/components/ServiceDecks";
import { CovinaHQ } from "@/components/CovinaHQ";
import { TrustedPartners } from "@/components/TrustedPartners";
import { Testimonials } from "@/components/Testimonials";
import { ContactForm } from "@/components/ContactForm";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  // Prevent scroll during loading
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isLoading]);

  return (
    <main className="min-h-screen bg-navy selection:bg-red selection:text-white">
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader key="preloader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Navbar />
          <Hero />
          <TrustedPartners />
          <HeritageBlock />
          <ServiceDecks />
          <Testimonials />
          <CovinaHQ />
          <ContactForm />
        </>
      )}
    </main>
  );
}
