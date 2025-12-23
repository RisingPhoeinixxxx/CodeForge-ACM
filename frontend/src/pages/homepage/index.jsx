import React, { useEffect } from 'react';
import Header from '../../components/Header';
import HeroSection from './components/HeroSection';
import FeaturesGrid from './components/FeaturesGrid';
import GlobalActivityFeed from './components/GlobalActivityFeed';
import PerformanceShowcase from './components/PerformanceShowcase';
import CommunityShowcase from './components/CommunityShowcase';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

const Homepage = () => {
  useEffect(() => {
    document.title = 'CodeForge ACM - Real-Time Code Execution Platform';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="main-content">
        <HeroSection />
        <FeaturesGrid />
        <GlobalActivityFeed />
        <PerformanceShowcase />
        <CommunityShowcase />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Homepage;