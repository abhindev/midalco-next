import Navigation from '../components/layout/Navigation';
import Footer from '../components/layout/Footer';
import Experience from '../components/three/Experience';
import HeroSection from '../components/sections/HeroSection';
import StorySection from '../components/sections/StorySection';
import IntroSection from '../components/sections/IntroSection';
import RangeSection from '../components/sections/RangeSection';
import ConfigsSection from '../components/sections/ConfigsSection';
import ProfilesSection from '../components/sections/ProfilesSection';
import WhySection from '../components/sections/WhySection';
import ProcessSection from '../components/sections/ProcessSection';
import GuidanceSection from '../components/sections/GuidanceSection';
import FaqSection from '../components/sections/FaqSection';
import EnquirySection from '../components/sections/EnquirySection';
import FinalCtaSection from '../components/sections/FinalCtaSection';

export default function Page() {
  return (
    <>
      <canvas id="gl" aria-hidden="true" />
      <Navigation />
      <main id="top">
        <HeroSection />
        <StorySection />
        <IntroSection />
        <RangeSection />
        <ConfigsSection />
        <ProfilesSection />
        <WhySection />
        <ProcessSection />
        <GuidanceSection />
        <FaqSection />
        <EnquirySection />
        <FinalCtaSection />
      </main>
      <Footer />
      <Experience />
    </>
  );
}
