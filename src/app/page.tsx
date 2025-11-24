import React from "react";
import Navbar from "@/components/Home/navbar";
import HeroSection from "@/components/Home/hero-section";
import ProductsSection from "@/components/Home/products-section";
import CompanyLogos from "@/components/Home/company-logos";
import ChanceCalculator from "@/components/Home/chance-calculator";
import InformationSection from "@/components/Home/information-section";
import StepsSection from "@/components/Home/steps-section";
import TestimonialSection from "@/components/Home/testimonial-section";
import PricingSection from "@/components/Home/pricing-section";
import IntegrationsSection from "@/components/Home/integrations-section";
import FAQSection from "@/components/Home/faq-section";
import CtaFooter from "@/components/Home/cta-footer";
import Footer from "@/components/Home/footer";
// import CalNew from "@/components/sections/calNew";

const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen bg-[#11111A] overflow-visible">
      {/* Header with Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </header>

      {/* Main Content */}
      <div className="pt-22 sm:pt-24 overflow-visible">
        <HeroSection />
        <div className="relative z-15 overflow-visible">
          <div className="">
            <ProductsSection />
          </div>
          <div className="bg-white">
            {/* <CalNew /> */}
            <CompanyLogos />
            <ChanceCalculator />
            <InformationSection />
            <StepsSection />
            <TestimonialSection />
            <PricingSection />
            <IntegrationsSection />
            <FAQSection />
            <CtaFooter />
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
};

export default HomePage;
