import React from 'react';
import { useLazyBackground } from '../hooks/useLazyBackground';

// Feature images
import firstFeature from '../assets/firstFeature.jpg';
import secondFeature from '../assets/secondFeature.jpg';
import thirdFeature from '../assets/thirdFeature.jpg';

// Partner SVGs
import forbesLogo from '../assets/Forbes.svg';
import gilletteLogo from '../assets/Gillette.svg';
import nytLogo from '../assets/The New York Times.svg';
import gqLogo from '../assets/GQ.svg';
import himsLogo from '../assets/Hims.svg';
import vogueLogo from '../assets/Vogue.svg';
import healthlineLogo from '../assets/Healthline Media.svg';

// Section Background
import secondSectionBG from '../assets/secondSectionBG.jpg';


export default function FeaturesSection() {
  const [sectionRef, isVisible] = useLazyBackground();
  const features = [
    {
      id: 1,
      title: "GET YOUR GROOMING ESSENTIALS DELIVERED TO YOUR DOOR",
      description: "Say goodbye to last-minute trips to the store and never run out of your favorite products again. With regular, scheduled deliveries, you'll always have the grooming essentials you need on hand.",
      image: firstFeature,
      imageAlt: "Grooming essentials flatlay layout",
      reverse: false,
    },
    {
      id: 2,
      title: "SAVE COST ON QUALITY GROOMING PRODUCTS",
      description: "As a subscriber, you'll receive exclusive discounts and other cost-saving benefits, such as free shipping and members-only sales. This means you can save money on the products you use regularly and enjoy even more value from your subscription.",
      image: secondFeature,
      imageAlt: "Shaver and premium scissors layout",
      reverse: true,
    },
    {
      id: 3,
      title: "PERSONALIZE YOUR SELF CARE ROUTINE",
      description: "We know that every person's grooming needs are different. That's why our service allows you to customize your deliveries based on your unique preferences, such as product selection, delivery frequency, and even product recommendations based on your interests and lifestyle.",
      image: thirdFeature,
      imageAlt: "Premium razor, comb and shaving brush layout",
      reverse: false,
    },
  ];

  const partners = [
    { name: 'Forbes', logo: forbesLogo },
    { name: 'Gillette', logo: gilletteLogo },
    { name: 'The New York Times', logo: nytLogo },
    { name: 'GQ', logo: gqLogo },
    { name: 'Hims', logo: himsLogo },
    { name: 'Vogue', logo: vogueLogo },
    { name: 'Healthline', logo: healthlineLogo },
  ];

  return (
    <section 
      id="featured"
      ref={sectionRef}
      style={{ backgroundImage: isVisible ? `url(${secondSectionBG})` : 'none' }}
      className="relative w-full bg-cover bg-center bg-no-repeat py-24 px-6 md:px-12 lg:px-24 select-none"
    >
      
      {/* Top Header */}
      <div className="max-w-4xl mx-auto text-center mb-20">
        <span className="bg-gradient-to-b from-ultimate-start to-ultimate-end bg-clip-text text-transparent inline-block uppercase font-fjalla text-[14px] tracking-widest font-bold">
          FEATURES
        </span>
        <h2 className="mt-3 text-white text-3xl sm:text-4xl md:text-5xl font-fjalla uppercase tracking-wide leading-tight">
          TAILORED TO YOUR NEEDS
        </h2>
        <p className="mt-4 text-gray-400 text-lg md:text-xl font-alegreya font-light max-w-2xl mx-auto leading-relaxed">
          Richards™ gives you a customized selection of grooming and lifestyle products that fit your preferences and lifestyle.
        </p>
      </div>

      {/* Feature Grid List */}
      <div className="max-w-6xl mx-auto flex flex-col space-y-24 md:space-y-32">
        {features.map((feat) => (
          <div 
            key={feat.id}
            className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20"
          >
            {/* Text Box */}
            <div className={`w-full text-center md:text-left md:w-1/2 flex flex-col justify-center ${feat.reverse ? 'order-2 md:pl-6' : 'order-2 md:order-1 md:pr-6'}`}>
              <h3 className="text-white text-2xl md:text-3xl lg:text-4xl font-fjalla uppercase tracking-wide leading-tight">
                {feat.title}
              </h3>
              <p className="mt-6 text-gray-400 text-[16px] md:text-lg font-alegreya font-light leading-relaxed tracking-wide">
                {feat.description}
              </p>
            </div>

            {/* Image Box */}
            <div className={`w-full md:w-1/2 flex justify-center ${feat.reverse ? 'order-1' : 'order-1 md:order-2'}`}>
              <div className="relative w-full max-w-[480px] rounded-[24px] overflow-hidden feature-image-shadow transition-all-300 hover:scale-[1.02]">
                {/* ↓ Control image dullness here — lower value = darker image. Range: brightness-[0.0] to brightness-[1.0] */}
                <img 
                  src={feat.image} 
                  alt={feat.imageAlt} 
                  className="w-full h-auto aspect-square object-cover rounded-[24px] brightness-[0.65]"
                />
                
                {/* Dark colour-grade overlay for atmospheric depth.
                    ↓ Adjust bg-black/XX to change overlay darkness (bg-black/10 lighter, bg-black/40 darker) */}
                <div className="absolute inset-0 rounded-[24px] bg-black/20 pointer-events-none" />

                {/* Figma inner-shadow overlay */}
                <div className="absolute inset-0 rounded-[24px] pointer-events-none shadow-[inset_0_1.5px_3px_rgba(254,233,211,0.25)] border border-white/5" />
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Featured By Sub-section */}
      <div className="max-w-6xl mx-auto mt-28 md:mt-36 pt-16 border-t border-white/10">
        <div className="text-center mb-10">
          <span className="bg-gradient-to-b from-ultimate-start to-ultimate-end bg-clip-text text-transparent inline-block uppercase font-fjalla text-[13px] tracking-widest font-bold">
            FEATURED BY
          </span>
        </div>
        
        {/* Partners Flex-wrap Row */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
          {partners.map((partner) => (
            <div 
              key={partner.name}
              className="h-7 md:h-9 flex items-center justify-center opacity-60 hover:opacity-100 hover:scale-105 transition-all-300 brightness-0 invert cursor-pointer"
            >
              <img 
                src={partner.logo} 
                alt={`${partner.name} logo`}
                className="max-h-full w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
