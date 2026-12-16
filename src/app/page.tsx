"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import LanguageSelection from "@/components/LanguageSelection";
import EnvelopeOpener from "@/components/EnvelopeOpener";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
// import OurStorySection from "@/components/OurStorySection";
import CoupleSection from "@/components/CoupleSection";
// import DoubleExposureSection from "@/components/DoubleExposureSection";
// import GallerySection from "@/components/GallerySection";
import FamilySection from "@/components/FamilySection";
import EventsSection from "@/components/EventsSection";
import VenueSection from "@/components/VenueSection";
import CountdownSection from "@/components/CountdownSection";
// import RSVPSection from "@/components/RSVPSection";
import ClosingSection from "@/components/ClosingSection";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  const { isHydrated, showLanguageScreen } = useLanguage();
  const [, setInvitationOpened] = useState(false);

  return (
    <>
      {/* Bilingual language selection overlay (first visit / 5s auto-Hindi) */}
      <LanguageSelection />

      {/* Prevent premature interaction before hydration or language choice */}
      {!isHydrated && (
        <div
          className="fixed inset-0 z-[9998]"
          style={{
            background: "linear-gradient(135deg, #FAF7F2 0%, #F5E6C8 100%)",
          }}
        />
      )}

      {/* Opening luxury envelope invitation reveal */}
      {isHydrated && !showLanguageScreen && (
        <EnvelopeOpener onComplete={() => setInvitationOpened(true)} />
      )}

      {/* Main website content (locked from pointer/focus while language screen is open) */}
      <main
        className="relative"
        aria-hidden={showLanguageScreen}
        inert={showLanguageScreen ? true : undefined}
      >
        <Navigation />
        <HeroSection />
        {/* <OurStorySection /> */}
        <CoupleSection />
        {/* <DoubleExposureSection /> */}
        <FamilySection />
        <EventsSection />
        <VenueSection />
        {/* <GallerySection /> */}
        <CountdownSection />
        {/* <RSVPSection /> */}
        <ClosingSection />
        <MusicPlayer />
      </main>
    </>
  );
}
