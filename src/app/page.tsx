
import HeroSection from "@/components/sections/HeroSection";
import QuickAccess from "@/components/sections/QuickAccess";
import AboutSection from "@/components/sections/AboutSection";
import LatestArticles from "@/components/sections/LatestArticles";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickAccess />
      <AboutSection />
      <LatestArticles />
    </>
  );
}
