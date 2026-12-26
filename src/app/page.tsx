import type { Metadata } from "next";
import CtaBlock from "@/components/CtaBlock";
import AboutTeaser from "@/components/home/AboutTeaser";
import Hero from "@/components/home/Hero";
import KeywordsMarquee from "@/components/home/KeywordsMarquee";
import RecentWork from "@/components/home/RecentWork";
import ReviewSlider from "@/components/home/ReviewSlider";
import ServicePanels from "@/components/home/ServicePanels";
import StatsCards from "@/components/home/StatsCards";
import { HERO } from "@/content/home";
import { PHOTOS } from "@/content/photos";
import { REVIEWS } from "@/content/reviews";
import { CORE_SERVICES } from "@/content/services";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <main>
      <Hero phrases={HERO.phrases} photos={HERO.photos.map((key) => PHOTOS[key])} />
      <ServicePanels />
      <ReviewSlider reviews={REVIEWS} />
      <KeywordsMarquee />
      <RecentWork />
      <StatsCards serviceNames={CORE_SERVICES.map((service) => service.title)} photo={PHOTOS.walnutPair} />
      <AboutTeaser />
      <CtaBlock />
    </main>
  );
}
