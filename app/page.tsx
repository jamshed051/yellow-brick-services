import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { TrustBar } from '@/components/trust-bar';
import { ServicesSection } from '@/components/services-section';
import { CoverageSection } from '@/components/coverage-section';
import { HowItWorks } from '@/components/how-it-works';
import { ClientsSection } from '@/components/clients-section';
import { ComplianceBadges } from '@/components/compliance-badges';
import { VendorCTA } from '@/components/vendor-cta';
import { Testimonials } from '@/components/testimonials';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Hero />
        <TrustBar />
        <ServicesSection />
        <CoverageSection />
        <HowItWorks />
        <ClientsSection />
        <ComplianceBadges />
        <VendorCTA />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
