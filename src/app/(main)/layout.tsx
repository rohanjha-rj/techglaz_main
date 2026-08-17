import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FooterGallerySection from "@/components/layout/FooterGallerySection";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ScrollProgress from "@/components/shared/ScrollProgress";
import BackToTop from "@/components/shared/BackToTop";
import InternshipMarquee from "@/components/layout/InternshipMarquee";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {/* Top scroll progress indicator */}
      <ScrollProgress />

      {/* Bihar Engineering University Internship Marquee Announcement */}
      <InternshipMarquee />

      {/* Header Navigation */}
      <Navbar />
      
      {/* Main content viewport */}
      <main className="flex-grow">
        {children}
      </main>
      
      {/* Dynamic gallery section above footer */}
      <FooterGallerySection />

      {/* Footer information */}
      <Footer />

      {/* Back to top scroll button */}
      <BackToTop />
      
      {/* Floating Action Button */}
      <WhatsAppButton />
    </>
  );
}

