"use client";

import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import CoupleSection from "@/components/CoupleSection";
import PortraitArtSection from "@/components/PortraitArtSection";
import FamilySection from "@/components/FamilySection";
import EventsSection from "@/components/EventsSection";
import VenueSection from "@/components/VenueSection";
import CountdownSection from "@/components/CountdownSection";
import ClosingSection from "@/components/ClosingSection";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
      <CoupleSection />
      {/* <PortraitArtSection /> */}
      {/* <FamilySection /> */}
      <EventsSection />
      <VenueSection />
      {/* <CountdownSection /> */}
      <ClosingSection />
      <MusicPlayer />
    </main>
  );
}
