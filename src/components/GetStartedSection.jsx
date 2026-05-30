import React from 'react';
import { useLazyBackground } from '../hooks/useLazyBackground';

// Background image
import getStartedBG from '../assets/getStartedBG.jpg';

// SVG Icons
import Check from '../assets/Check.svg';
import checkMiss from '../assets/checkMiss.svg';

export default function GetStartedSection() {
  const [sectionRef, isVisible] = useLazyBackground();
  const planBenefits = [
    { text: "A curated selection of grooming and lifestyle products.", included: true },
    { text: "Free shipping on all orders.", included: true },
    { text: "Pause or cancel your subscription at any time.", included: true },
    { text: "Monthly surprises and perks.", included: false },
    { text: "A bonus gift with your first delivery.", included: false },
    { text: "Early access to new and exclusive products.", included: false },
    { text: "Special perks and discounts.", included: false },
    { text: "Access to a personal grooming consultant.", included: false },
    { text: "Ability to send one-time gifts to friends or family at a discounted rate.", included: false }
  ];

  // Helper arrays for monthly vs annual benefits list
  const monthlyBenefits = planBenefits.map(benefit => ({ ...benefit }));
  const annualBenefits = planBenefits.map(benefit => ({ ...benefit, included: true }));

  return (
    <section
      id="pricing"
      ref={sectionRef}
      style={{ backgroundImage: isVisible ? `url(${getStartedBG})` : 'none' }}
      className="relative w-full bg-cover bg-center bg-no-repeat py-24 px-6 md:px-12 lg:px-24 select-none"
    >
      {/* Ambient dark vignette for maximum atmospheric depth and contrast */}
      <div className="absolute inset-0 bg-black/65 pointer-events-none z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0c10]/70 via-transparent to-[#0b0c10]/75 pointer-events-none z-0" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="bg-gradient-to-b from-ultimate-start to-ultimate-end bg-clip-text text-transparent inline-block uppercase font-fjalla text-[14px] tracking-widest font-bold">
            GET STARTED
          </span>
          <h2 className="mt-3 text-white text-3xl sm:text-5xl font-fjalla uppercase tracking-wide leading-tight">
            LEVEL UP YOUR GROOMING GAME
          </h2>
          <p className="mt-4 text-gray-300 text-lg sm:text-xl font-alegreya font-light max-w-2xl mx-auto tracking-wide">
            Start the journey of becoming a better man. Choose the plan that is best for you.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* Card 1: Monthly Plan */}
          <div className="get-started-card-left rounded-[24px] p-8 md:p-12 flex flex-col justify-between overflow-hidden relative transition-all-300 hover:scale-[1.015]">
            
            {/* Very large faint price watermark in background */}
            <div 
              className="absolute top-0 right-0 text-[180px] sm:text-[230px] font-fjalla text-[#F79526] opacity-[0.025] leading-none pointer-events-none select-none z-0 translate-x-8 -translate-y-8"
              aria-hidden="true"
            >
              25
            </div>

            <div className="relative z-10">
              {/* Card Title */}
              <h3 className="text-2xl sm:text-3xl font-fjalla uppercase tracking-wider mb-5">
                <span className="bg-gradient-to-b from-ultimate-start to-ultimate-end bg-clip-text text-transparent inline-block">
                  Monthly
                </span>
              </h3>
              
              {/* Card Price */}
              <div className="flex items-baseline mb-6">
                <span className="bg-gradient-to-b from-ultimate-start to-ultimate-end bg-clip-text text-transparent inline-block text-5xl sm:text-6xl font-fjalla uppercase font-bold">
                  $25
                </span>
              </div>
              
              {/* Card Subtitle */}
              <p className="text-gray-300 font-alegreya font-light text-[15px] sm:text-[17px] mb-8 tracking-wide">
                With a monthly subscription, you get:
              </p>

              {/* Benefits List */}
              <ul className="space-y-4.5 mb-12">
                {monthlyBenefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <img
                      src={benefit.included ? Check : checkMiss}
                      alt={benefit.included ? "Benefit included" : "Benefit excluded"}
                      className="w-[18px] h-[18px] sm:w-5 sm:h-5 mt-1 shrink-0 select-none pointer-events-none"
                    />
                    <span 
                      className={`font-alegreya font-light text-[15px] sm:text-[17px] leading-relaxed tracking-wide ${
                        benefit.included ? "text-gray-200" : "text-[#FAB363]/30"
                      }`}
                    >
                      {benefit.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <div className="relative z-10 mt-auto">
              <button 
                type="button"
                className="w-full py-4 rounded-[12px] bg-transparent hover:bg-[#F79526]/10 font-fjalla tracking-widest text-[14px] uppercase transition-all-300 cursor-pointer gradient-border-btn-started"
              >
                <span className="bg-gradient-to-b from-ultimate-start to-ultimate-end bg-clip-text text-transparent inline-block">
                  START YOUR PLAN
                </span>
              </button>
            </div>

          </div>

          {/* Card 2: Annual Plan */}
          <div className="get-started-card-right rounded-[24px] p-8 md:p-12 flex flex-col justify-between overflow-hidden relative transition-all-300 hover:scale-[1.015]">
            
            {/* Very large faint price watermark in background */}
            <div 
              className="absolute top-0 right-0 text-[180px] sm:text-[230px] font-fjalla text-[#F79526] opacity-[0.025] leading-none pointer-events-none select-none z-0 translate-x-12 -translate-y-8"
              aria-hidden="true"
            >
              250
            </div>

            <div className="relative z-10">
              {/* Card Title */}
              <h3 className="text-white text-2xl sm:text-3xl font-fjalla uppercase tracking-wider mb-5">
                Annually
              </h3>
              
              {/* Card Price */}
              <div className="flex items-baseline mb-6">
                <span className="text-white text-5xl sm:text-6xl font-fjalla uppercase font-bold">
                  $250
                </span>
              </div>
              
              {/* Card Subtitle */}
              <p className="text-gray-200 font-alegreya font-light text-[15px] sm:text-[17px] mb-8 tracking-wide">
                With an annual subscription, you get:
              </p>

              {/* Benefits List */}
              <ul className="space-y-4.5 mb-12">
                {annualBenefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <img
                      src={Check}
                      alt="Benefit included"
                      className="w-[18px] h-[18px] sm:w-5 sm:h-5 mt-1 shrink-0 select-none pointer-events-none"
                    />
                    <span className="text-gray-200 font-alegreya font-light text-[15px] sm:text-[17px] leading-relaxed tracking-wide">
                      {benefit.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <div className="relative z-10 mt-auto">
              <button 
                type="button"
                className="w-full py-4 rounded-[12px] bg-gradient-to-r from-[--color-button-start] to-[--color-button-end] hover:from-[--color-ultimate-start] hover:to-[--color-ultimate-end] text-white font-fjalla tracking-widest text-[14px] uppercase transition-all-300 shadow-[0_4px_14px_rgba(247,137,13,0.2)] hover:shadow-[0_6px_20px_rgba(247,137,13,0.4)] cursor-pointer"
              >
                START YOUR PLAN
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
