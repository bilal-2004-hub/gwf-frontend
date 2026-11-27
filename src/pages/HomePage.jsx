import React from 'react';
import HeroSection from '../components/HeroSection';
import MetricsAndMarquee from '../components/MetricsAndMarquee';
import BuilderSection from '../components/BuilderSection';
import FeaturesClarity from '../components/FeaturesClarity';
import SixStepsSection from '../components/SixStepsSection';
import FeeCalculator from '../components/FeeCalculator';
import ProfitSharingSection from '../components/ProfitSharingSection';
import InvestorOpportunities from '../components/InvestorOpportunities';
import DashboardAndSafeguards from '../components/DashboardAndSafeguards';
import TestimonialAndFaq from '../components/TestimonialAndFaq';
import BlogAndCta from '../components/BlogAndCta';

export default function HomePage() {
  return (
    <main className="flex-grow">
      {/* 1. Hero Section with 3 floating preview cards */}
      <HeroSection />

      {/* 2. Metrics Summary & Double Marquee Categories */}
      <MetricsAndMarquee />

      {/* 3. Funding for Every Kind of Builder Matrix */}
      <BuilderSection />

      {/* 4. Funding that is Clear from First Step Features */}
      <FeaturesClarity />

      {/* 5. Six Clear Steps from Application to Funding */}
      <SixStepsSection />

      {/* 6. Fee Calculator & Illustrative Table */}
      <FeeCalculator />

      {/* 7. Profit is Shared on What is Actually Left Pipeline */}
      <ProfitSharingSection />

      {/* 8. Opportunities Reviewed Before They Reach You */}
      <InvestorOpportunities />

      {/* 9. Everything Tracked in One Place & Safeguards */}
      <DashboardAndSafeguards />

      {/* 10. Testimonials & Everything You Need to Know FAQs */}
      <TestimonialAndFaq />

      {/* 11. Latest from GWF & Ready to Grow With GWF CTA */}
      <BlogAndCta />
    </main>
  );
}
