import React from 'react';
import { Header } from '../components/common/Header.jsx';
import { CtaSection } from '../components/common/CtaSection.jsx';
import { Footer } from '../components/common/Footer.jsx';
import { BookCallModal } from '../components/common/BookCallModal.jsx';
import { MobileMenuModal } from '../components/common/MobileMenuModal.jsx';
import { HeroSection } from '../components/home/HeroSection.jsx';
import { BenefitsIntroSection } from '../components/home/BenefitsIntroSection.jsx';
import { BenefitsSliderSection } from '../components/home/BenefitsSliderSection.jsx';
import { QuoteSection } from '../components/home/QuoteSection.jsx';
import { ConceptHorizontalSection } from '../components/home/ConceptHorizontalSection.jsx';
import { LocationMapSection } from '../components/home/LocationMapSection.jsx';
import { TypologySliderSection } from '../components/home/TypologySliderSection.jsx';
import { ResidencesIntroSection } from '../components/home/ResidencesIntroSection.jsx';
import { AmenitiesScrollSection } from '../components/home/AmenitiesScrollSection.jsx';
import { LivingSpaceSection } from '../components/home/LivingSpaceSection.jsx';
import { ArchitectureScrollSection } from '../components/home/ArchitectureScrollSection.jsx';
import { OtherAccordionSection } from '../components/home/OtherAccordionSection.jsx';
import { FloatingTips } from '../components/home/FloatingTips.jsx';

export function HomePage() {
  return (
    <main className="transition-container" data-barba="container" data-barba-namespace="home">
      <Header isHome />
      <HeroSection />
      <BenefitsIntroSection />
      <BenefitsSliderSection />
      <QuoteSection />
      <ConceptHorizontalSection />
      <LocationMapSection />
      <TypologySliderSection />
      <ResidencesIntroSection />
      <AmenitiesScrollSection />
      <LivingSpaceSection />
      <ArchitectureScrollSection />
      <OtherAccordionSection />
      <CtaSection />
      <Footer showToTop />
      <BookCallModal />
      <MobileMenuModal />
      <FloatingTips />
    </main>
  );
}
