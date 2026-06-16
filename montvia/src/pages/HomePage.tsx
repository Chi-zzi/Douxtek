import HeroSection from "../components/home/HeroSection";
import CompanyOverview from "../components/home/CompanyOverview";
import CoreServices from "../components/home/CoreServices";
import WhyChooseUs from "../components/home/WhyChooseUs";
import FeaturedProjects from "../components/home/FeaturedProjects";
import IndustriesSection from "../components/home/IndustriesSection";
import Certifications from "../components/home/Certifications";
import Testimonials from "../components/home/Testimonials";
import CallToAction from "../components/home/CallToAction";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyOverview />
      <CoreServices />
      <WhyChooseUs />
      <FeaturedProjects />
      <IndustriesSection />
      <Certifications />
      <Testimonials />
      <CallToAction />
    </>
  );
}
