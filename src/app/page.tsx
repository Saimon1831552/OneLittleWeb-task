import Hero from "@/components/shared/hero/Hero";
import ServiceCard from "@/components/shared/services/services";
import Pricing from "@/components/shared/pricing/pricing";
import Tools from "@/components/shared/toolsUsed/toolsUsed";
import HowItWorksAndFeatures from "@/components/shared/feature/feature";
import Testimonials from "@/components/shared/testimonial/testimonial";
import FAQ from "@/components/shared/faq/faq";

export default function Home() {
  return (
    <div>
      <Hero></Hero>
      <ServiceCard></ServiceCard>
      <Pricing></Pricing>
      <Tools></Tools>
      <HowItWorksAndFeatures></HowItWorksAndFeatures>
      <Testimonials></Testimonials>
      <FAQ></FAQ>
    </div>
  );
}
