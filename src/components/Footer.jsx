import React from "react";
import { useLazyBackground } from '../hooks/useLazyBackground';

// Background and decorative assets
import footerBG from "../assets/footerBG.jpg";
import symbolLogo from "../assets/Symbol.png";
import footerSymbol from "../assets/footerSymbol.png";

export default function Footer() {
  const [sectionRef, isVisible] = useLazyBackground();
  return (
    <footer className="relative w-full bg-[#100A03]/90 lg:py-0 py-8 px-6 md:px-12 lg:px-24 select-none overflow-hidden text-white font-work-sans">
      {/* Background image overlay matching Figma properties:
          Opacity = 35% and Color Overlay = #100A03 */}
      <div
        ref={sectionRef}
        style={{ backgroundImage: isVisible ? `url(${footerBG})` : 'none' }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.15] pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Subtle bottom-to-top vignette to blend with preceding sections */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#100A03] via-transparent to-transparent pointer-events-none z-0" />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col justify-between h-full min-h-[400px]">
        {/* Top Row: Links and Razor Watermark */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-20 mb-16 lg:mb-0">
          {/* Left Block: Logo & Column Links */}
          <div className="w-full lg:w-2/3 flex flex-col mt-6">
            {/* Logo and brand name */}
            <div className="flex items-center space-x-3 mb-8 cursor-pointer group w-fit">
              <img
                src={symbolLogo}
                alt="Richards Logo Symbol"
                className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-white text-2xl font-bold tracking-widest uppercase transition-colors duration-300 group-hover:text-ultimate-start">
                RICHARDS
              </span>
            </div>

            {/* Links Columns Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6 md:gap-10">
              {/* PRODUCTS COLUMN */}
              <div>
                <h4 className="text-white text-[13px] font-bold tracking-widest uppercase mb-6 sm:mb-8">
                  PRODUCTS
                </h4>
                <ul className="space-y-3 font-light text-sm">
                  <li>
                    <a
                      href="#plans"
                      className="text-[#E4D8CC]/70 hover:text-white transition-all-300 tracking-wide block"
                    >
                      Subscription Plans
                    </a>
                  </li>
                  <li>
                    <a
                      href="#recommendations"
                      className="text-[#E4D8CC]/70 hover:text-white transition-all-300 tracking-wide block"
                    >
                      Personalized Recommendations
                    </a>
                  </li>
                  <li>
                    <a
                      href="#gifts"
                      className="text-[#E4D8CC]/70 hover:text-white transition-all-300 tracking-wide block"
                    >
                      Gift Subscriptions
                    </a>
                  </li>
                  <li>
                    <a
                      href="#brands"
                      className="text-[#E4D8CC]/70 hover:text-white transition-all-300 tracking-wide block"
                    >
                      Our Brands
                    </a>
                  </li>
                </ul>
              </div>

              {/* COMPANY COLUMN */}
              <div>
                <h4 className="text-white text-[13px] font-bold tracking-widest uppercase mb-6 sm:mb-8">
                  COMPANY
                </h4>
                <ul className="space-y-3 font-light text-[14px]">
                  <li>
                    <a
                      href="#about"
                      className="text-[#E4D8CC]/70 hover:text-white transition-all-300 tracking-wide block"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      className="text-[#E4D8CC]/70 hover:text-white transition-all-300 tracking-wide block"
                    >
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#track"
                      className="text-[#E4D8CC]/70 hover:text-white transition-all-300 tracking-wide block"
                    >
                      Track Your Order
                    </a>
                  </li>
                  <li>
                    <a
                      href="#returns"
                      className="text-[#E4D8CC]/70 hover:text-white transition-all-300 tracking-wide block"
                    >
                      Return Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#refund"
                      className="text-[#E4D8CC]/70 hover:text-white transition-all-300 tracking-wide block"
                    >
                      Refund Policy
                    </a>
                  </li>
                </ul>
              </div>

              {/* SUPPORT COLUMN */}
              <div>
                <h4 className="text-white text-[13px] font-bold tracking-widest uppercase mb-6 sm:mb-8">
                  SUPPORT
                </h4>
                <ul className="space-y-3 font-light text-[14px]">
                  <li>
                    <a
                      href="#faqs"
                      className="text-[#E4D8CC]/70 hover:text-white transition-all-300 tracking-wide block"
                    >
                      FAQs
                    </a>
                  </li>
                  <li>
                    <a
                      href="#shipping"
                      className="text-[#E4D8CC]/70 hover:text-white transition-all-300 tracking-wide block"
                    >
                      Shipping & Returns
                    </a>
                  </li>
                  <li>
                    <a
                      href="#support"
                      className="text-[#E4D8CC]/70 hover:text-white transition-all-300 tracking-wide block"
                    >
                      Contact Support
                    </a>
                  </li>
                  <li>
                    <a
                      href="#accessibility"
                      className="text-[#E4D8CC]/70 hover:text-white transition-all-300 tracking-wide block"
                    >
                      Accessibility
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Row: Copyright and Socials */}
            <div className="w-full pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
              {/* Copyright text */}
              <span className="text-[#E4D8CC]/45 font-light text-[13px] sm:text-[14px] tracking-wide text-center sm:text-left">
                Copyright © 2022 Richards Limited. All Rights Reserved.
              </span>

              {/* Minimalist Social Badges */}
              <div className="flex items-center space-x-6 text-[#E4D8CC]/60">
                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-all-300 hover:scale-110"
                  aria-label="Richards on LinkedIn"
                >
                  <svg
                    className="w-[18px] h-[18px] fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-all-300 hover:scale-110"
                  aria-label="Richards on Facebook"
                >
                  <svg
                    className="w-[18px] h-[18px] fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                  </svg>
                </a>

                {/* Twitter */}
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-all-300 hover:scale-110"
                  aria-label="Richards on Twitter"
                >
                  <svg
                    className="w-[18px] h-[18px] fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-all-300 hover:scale-110"
                  aria-label="Richards on Instagram"
                >
                  <svg
                    className="w-[18px] h-[18px] fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-all-300 hover:scale-110"
                  aria-label="Richards on YouTube"
                >
                  <svg
                    className="w-[18px] h-[18px] fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.498 6.163c-.272-1.022-1.074-1.825-2.097-2.097-1.85-.496-9.25-.496-9.25-.496s-7.4 0-9.25.496c-1.023.272-1.825 1.075-2.097 2.097-.496 1.85-.496 5.723-.496 5.723s0 3.874.496 5.723c.272 1.023 1.074 1.825 2.097 2.097 1.85.496 9.25.496 9.25.496s7.4 0 9.25-.496c1.023-.272 1.825-1.075 2.097-2.097.496-1.85.496-5.723-.496-5.723s0-3.874-.496-5.723zm-14.498 9.587v-7.5l6.5 3.75-6.5 3.75z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Block: Large Outline Razor Watermark */}
          <div className="w-full lg:w-1/3 flex lg:justify-end justify-center items-center relative lg:min-h-[220px]">
            <img
              src={footerSymbol}
              alt="Richards Gold Razor Watermark"
              className="w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[380px] h-auto object-contain select-none pointer-events-none transition-transform duration-700 hover:rotate-3"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
