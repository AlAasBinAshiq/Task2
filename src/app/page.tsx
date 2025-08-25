import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import GetStartedSection from '@/components/GetStartedSection';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import OurValue from '@/components/Ourvalue';
import Residence from '@/components/Residence';
import Sponsors from '@/components/sponsers';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Sponsors />
      <Residence />
      <OurValue />
      <ContactSection />
      <GetStartedSection />
      <Footer />
    </>
  );
}
