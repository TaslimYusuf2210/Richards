import React from 'react';
import { useLazyBackground } from '../hooks/useLazyBackground';

// Background image
import thirdSectionBG from '../assets/thirdSectionBG.jpg';

// Vector icons (small foreground icons)
import signUpVector from '../assets/signUpVector.png';
import calenderVector from '../assets/calenderVector.png';
import searchVector from '../assets/searchVector.png';

// Faint large corner background images per card
import clipboardBG from '../assets/Clipboard.png';
import calendarBG from '../assets/Calendar.png';
import discoverBG from '../assets/Discover.png';

export default function HowItWorksSection() {
  const [sectionRef, isVisible] = useLazyBackground();
  const steps = [
    {
      id: 1,
      icon: signUpVector,
      cornerBG: clipboardBG,
      title: "SIGN UP FOR OUR SERVICES",
      description: "Answer a few questions about your grooming preferences, and we'll curate a customized selection of products just for you.",
      alt: "Sign up clipboard vector icon",
      cornerAlt: "Clipboard decorative background",
    },
    {
      id: 2,
      icon: calenderVector,
      cornerBG: calendarBG,
      title: "GET MONTHLY DELIVERIES",
      description: "Get regular deliveries brought right to your doorstep, with the convenience of choosing the frequency and quantity of your deliveries.",
      alt: "Calendar delivery vector icon",
      cornerAlt: "Calendar decorative background",
    },
    {
      id: 3,
      icon: searchVector,
      cornerBG: discoverBG,
      title: "DISCOVER NEW PRODUCTS",
      description: "Access a wide variety of exclusive perks including members-only discounts, free shipping on all orders, loyalty rewards, and so much more.",
      alt: "Search discover products vector icon",
      cornerAlt: "Discover decorative background",
    },
  ];

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      style={{ backgroundImage: isVisible ? `url(${thirdSectionBG})` : 'none' }}
      className="relative w-full bg-cover bg-center bg-no-repeat py-24 px-6 md:px-12 lg:px-24 select-none"
    >
      {/* Dark overlay for depth */}
      <div className="absolute inset-0 bg-black/75 pointer-events-none z-0" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="bg-gradient-to-b from-ultimate-start to-ultimate-end bg-clip-text text-transparent inline-block uppercase font-fjalla text-[14px] tracking-widest font-bold">
            HOW IT WORKS
          </span>
          <h2 className="mt-3 text-white text-3xl sm:text-4xl md:text-5xl font-fjalla uppercase tracking-wide leading-tight">
            ALL IT TAKES ARE THREE STEPS
          </h2>
          <p className="mt-4 text-gray-300 text-lg md:text-xl font-alegreya font-light max-w-2xl mx-auto tracking-wide">
            It doesn't get any easier than this.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {steps.map((step) => (
            <div
              key={step.id}
              className=" w-full step-card-gradient rounded-[24px] p-8 md:p-10 flex flex-col justify-start items-start text-left transition-all-300 hover:scale-[1.03] overflow-hidden"
            >
              {/* Faint corner background image - top right */}
              <img
                src={step.cornerBG}
                alt={step.cornerAlt}
                className="absolute top-0 right-0 w-40 h-40 object-contain opacity-50 pointer-events-none select-none translate-x-6 -translate-y-4"
                aria-hidden="true"
              />

              {/* Foreground Vector Icon */}
              <div className="relative z-10 h-14 w-14 mb-8 flex items-center justify-start">
                <img
                  src={step.icon}
                  alt={step.alt}
                  className="h-full w-auto object-contain"
                />
              </div>

              {/* Step Title */}
              <h3 className="relative z-10 text-xl md:text-2xl font-fjalla uppercase tracking-wide leading-tight">
                <span className="bg-gradient-to-b from-ultimate-start to-ultimate-end bg-clip-text text-transparent inline-block">
                  {step.title}
                </span>
              </h3>

              {/* Step Description */}
              <p className="relative z-10 mt-4 text-gray-300 text-[16px] sm:text-lg font-alegreya font-light leading-relaxed tracking-wide">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
