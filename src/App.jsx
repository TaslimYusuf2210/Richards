import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import HowItWorksSection from './components/HowItWorksSection';
import TestimonialSection from './components/TestimonialSection';
import GetStartedSection from './components/GetStartedSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen w-full bg-[#0b0c10]">
      {/* Navigation Header */}
      <Navbar />
      
      {/* Hero, Features, How It Works, Testimonials & Get Started Landing Views */}
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TestimonialSection />
        <GetStartedSection />
      </main>

      {/* Landing Footer */}
      <Footer />
    </div>
  );
}

export default App;


