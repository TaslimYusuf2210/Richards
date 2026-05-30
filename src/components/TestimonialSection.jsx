import React from 'react';
import { useLazyBackground } from '../hooks/useLazyBackground';

// Background image
import testimonialBG from '../assets/testimonialBG.jpg';

// Symbols/assets
import orangeGradientSymbol from '../assets/orangeGradientSymbol.png';
import softLifeSymbol from '../assets/softLifeSymbol.png';

export default function TestimonialSection() {
  const [sectionRef, isVisible] = useLazyBackground();
  const testimonials = [
    {
      id: 1,
      title: "A GAME-CHANGER",
      text: "This subscription service has been a game-changer for my grooming routine. I love the personalized recommendations and have discovered new products that I never would have found otherwise",
      author: "AHMED HASSAN, EGYPT"
    },
    {
      id: 2,
      title: "THE BEST OF THE BEST",
      text: "I used to spend hours researching and trying out new products, but now I can trust that I'm getting the best of the best delivered right to my doorstep.",
      author: "MIGUEL GARCIA, MEXICO"
    },
    {
      id: 3,
      title: "CAN'T BE BEATEN!",
      text: "The customization and convenience of this grooming subscription service can't be beaten! It's like having a personal shopper for all your grooming needs.",
      author: "KIM JI-HOON, SOUTH KOREA"
    },
    {
      id: 4,
      title: "CAN'T BE BEATEN!",
      text: "This grooming subscription service has been a lifesaver for me as a busy professional. The quality of the products is top-notch, and I love that I can pause or cancel my subscription at any time",
      author: "PRIYA PATEL, INDIA"
    },
    {
      id: 5,
      title: "THE PERFECT GIFT",
      text: "This subscription service is the perfect gift for anyone who loves grooming products. It's been a year since I gave it to my boyfriend, and he still raves about it!",
      author: "ANA SILVA, BRAZIL"
    },
    {
      id: 6,
      title: "NATURAL AND ECO-FRIENDLY",
      text: "This subscription service is a must-try for anyone looking for natural and eco-friendly grooming products. The selection is great, and I love that I can customize the frequency of deliveries.",
      author: "DAWOUD ALI KHAN, PAKISTAN"
    }
  ];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      style={{ backgroundImage: isVisible ? `url(${testimonialBG})` : 'none' }}
      className="relative w-full bg-cover bg-center bg-no-repeat py-24 px-6 md:px-12 lg:px-24 select-none"
    >
      {/* 70% opacity solid black overlay requested by user */}
      <div className="absolute inset-0 bg-black/70 pointer-events-none z-0" />

      {/* Black vignette overlay matching Figma spec */}
      {/* <div className="absolute inset-0 testimonial-bg-radial pointer-events-none z-0" /> */}

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="bg-gradient-to-b from-ultimate-start to-ultimate-end bg-clip-text text-transparent inline-block uppercase font-fjalla text-[14px] tracking-widest font-bold">
            TESTIMONIAL
          </span>
          <h2 className="mt-3 text-white text-3xl sm:text-5xl font-fjalla uppercase tracking-wide leading-tight">
            DON'T JUST TAKE OUR WORD FOR IT
          </h2>
          <p className="mt-4 text-gray-300 text-lg sm:text-xl font-alegreya font-light max-w-2xl mx-auto tracking-wide">
            Here's what our customers have to say.
          </p>
        </div>

        {/* Inner Container Card */}
        <div className="testimonial-card-gradient w-full rounded-[24px] px-8 py-16 md:py-20 md:px-16 overflow-hidden relative">
          
          {/* Faint large softLifeSymbol on the right side of the inner container */}
          <img
            src={softLifeSymbol}
            alt="Soft Life faint background symbol"
            className="absolute top-2/7 -right-16 -translate-y-1/2 w-[500px] h-auto object-contain opacity-[0.4] pointer-events-none select-none z-0"
            aria-hidden="true"
          />

          {/* Centered Orange Symbol at the top */}
          <div className="relative z-10 flex justify-center items-center mb-16">
            <img
              src={orangeGradientSymbol}
              alt="Orange gradient testimonial symbol"
              className="w-12 sm:w-14 h-auto object-contain"
            />
          </div>

          {/* Testimonial Grid (2 Columns) */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="flex flex-col items-center text-center justify-start max-w-md mx-auto transition-all-300 hover:scale-[1.02]"
              >
                {/* Review Title */}
                <h3 className="font-fjalla text-[18px] sm:text-[20px] uppercase tracking-widest mb-4 leading-tight font-bold">
                  <span className="bg-gradient-to-b from-ultimate-start to-ultimate-end bg-clip-text text-transparent inline-block">
                    {test.title}
                  </span>
                </h3>
                
                {/* Review Text */}
                <p className="text-gray-300 font-alegreya font-light text-[15px] sm:text-[17px] leading-relaxed tracking-wide mb-6">
                  {test.text}
                </p>

                {/* Author Info */}
                <span className="text-[#FAB363]/85 font-fjalla text-[12px] sm:text-[13px] tracking-widest uppercase font-semibold">
                  {test.author}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
