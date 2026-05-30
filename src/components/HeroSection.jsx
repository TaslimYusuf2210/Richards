import React from 'react';
import heroBg from '../assets/hero-bg.jpg';

export default function HeroSection() {
  return (
    <section 
      id="hero"
      className="relative min-height-screen min-h-screen w-full flex flex-col justify-between bg-cover bg-center select-none"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Premium Dark Overlay */}
      <div className="absolute inset-0 bg-black/75 z-0" />

      {/* Spacing for Navbar */}
      <div className="h-28 z-10" />

      {/* Hero Content */}
      <div className="relative z-10 flex-grow flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto mt-8 md:mt-12">
        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-fjalla uppercase tracking-wider leading-[1.08] max-w-4xl">
          DISCOVER THE{' '}
          <span className="bg-gradient-to-b from-ultimate-start to-ultimate-end bg-clip-text text-transparent inline-block drop-shadow-[0_0_20px_rgba(251,194,41,0.8)]">
            ULTIMATE
          </span>{' '}
          MEN'S GROOMING SUBSCRIPTION SERVICE
        </h1>

        <p className="mt-6 text-gray-300 text-lg sm:text-xl md:text-2xl font-light font-alegreya max-w-2xl leading-relaxed tracking-wide">
          Revolutionize your self care routine with our premium products delivered straight to your doorstep.
        </p>

        {/* View Our Plans Button */}
        <div className="mt-8 md:mt-12">
          <button className="px-10 py-4 font-fjalla font-bold tracking-widest text-[15px] uppercase shadow-[0_4px_25px_rgba(247,137,13,0.15)] transition-all-300 hover:brightness-110 hover:shadow-[0_4px_30px_rgba(247,137,13,0.3)] hover:scale-105 active:scale-95 cursor-pointer gradient-border-btn-hero">
            <span className="bg-gradient-to-b from-ultimate-start to-ultimate-end bg-clip-text text-transparent inline-block">
              VIEW OUR PLANS
            </span>
          </button>
        </div>
      </div>

      {/* Metrics Footer Grid */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 py-12 md:py-16 bg-gradient-to-t from-black/80 to-transparent">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
          
          {/* Stat 1 */}
          <div className="flex flex-col items-center px-2">
            <span className="text-white text-4xl sm:text-5xl font-fjalla font-bold tracking-wide">
              2M+
            </span>
            <span className="mt-2 text-gray-400 text-sm sm:text-[15px] font-alegreya font-light max-w-[200px] leading-tight tracking-wide">
              Subscribers, twice the number of our nearest competitor
            </span>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col items-center px-2">
            <span className="text-white text-4xl sm:text-5xl font-fjalla font-bold tracking-wide">
              625+
            </span>
            <span className="mt-2 text-gray-400 text-sm sm:text-[15px] font-alegreya font-light max-w-[200px] leading-tight tracking-wide">
              Recommendations from renowned healthcare facilities
            </span>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center px-2">
            <span className="text-white text-4xl sm:text-5xl font-fjalla font-bold tracking-wide">
              97%
            </span>
            <span className="mt-2 text-gray-400 text-sm sm:text-[15px] font-alegreya font-light max-w-[200px] leading-tight tracking-wide">
              Customer satisfaction, the highest in the industry
            </span>
          </div>

          {/* Stat 4 */}
          <div className="flex flex-col items-center px-2">
            <span className="text-white text-4xl sm:text-5xl font-fjalla font-bold tracking-wide">
              832K
            </span>
            <span className="mt-2 text-gray-400 text-sm sm:text-[15px] font-alegreya font-light max-w-[200px] leading-tight tracking-wide">
              Deliveries made from all over the world
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
