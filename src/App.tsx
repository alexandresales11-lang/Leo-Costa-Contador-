import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { TaxSimulator } from './components/TaxSimulator';
import { SocialProofHub } from './components/SocialProofHub';
import { QuickDiagnosticQuiz } from './components/QuickDiagnosticQuiz';
import { ServicesSection } from './components/ServicesSection';
import { NichesSection } from './components/NichesSection';
import { ComparisonSection } from './components/ComparisonSection';
import { AboutFounder } from './components/AboutFounder';
import { FaqSection } from './components/FaqSection';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AppointmentModal } from './components/AppointmentModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#060B19] text-slate-100 font-sans selection:bg-[#D4AF37] selection:text-black">
      {/* Top Fixed Header */}
      <Header onOpenModal={() => setModalOpen(true)} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section mirroring the reference banner & 3D Plaque */}
        <Hero onOpenModal={() => setModalOpen(true)} />

        {/* 2. Stats & Credibility Bar */}
        <StatsBar />

        {/* 3. Interactive Tax Simulator (High Conversion Tool) */}
        <TaxSimulator />

        {/* 4. Social Proof Hub (WhatsApp Prints, Instagram DMs, Client Audios, Case Studies) */}
        <SocialProofHub />

        {/* 5. 4-Step Quick Diagnostic Quiz */}
        <QuickDiagnosticQuiz />

        {/* 6. Strategic Services & Specializations */}
        <ServicesSection onOpenModal={() => setModalOpen(true)} />

        {/* 7. Industry Niches (Doctors, IT, E-commerce, Infoproducts, etc.) */}
        <NichesSection onOpenModal={() => setModalOpen(true)} />

        {/* 8. Leonardo Contabilidade vs Traditional Accounting */}
        <ComparisonSection onOpenModal={() => setModalOpen(true)} />

        {/* 9. About Léo Costa & Instagram Authority */}
        <AboutFounder onOpenModal={() => setModalOpen(true)} />

        {/* 10. Frequently Asked Questions */}
        <FaqSection onOpenModal={() => setModalOpen(true)} />

        {/* 11. Final High-Impact CTA Banner */}
        <CtaBanner onOpenModal={() => setModalOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Interactive WhatsApp Drawer */}
      <FloatingWhatsApp />

      {/* Free Consultation Booking Modal */}
      <AppointmentModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
      />
    </div>
  );
}
