import OrvanteHero from '@/components/OrvanteHero';
import TrustBento from '@/components/TrustBento';
import WorkShowcase from '@/components/WorkShowcase';
import Capabilities from '@/components/Capabilities';
import FeaturedCase from '@/components/FeaturedCase';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <>
      <OrvanteHero />
      <TrustBento />
      <WorkShowcase />
      <Capabilities />
      <FeaturedCase />
      <AboutSection />
      <ContactSection />
    </>
  );
}
