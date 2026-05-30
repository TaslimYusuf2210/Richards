import React, { useState, useEffect, useCallback } from 'react';
import symbolLogo from '../assets/Symbol.png';

export default function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { name: 'PRICING', href: '#pricing' },
    { name: 'HOW IT WORKS', href: '#how-it-works' },
    { name: 'FEATURED', href: '#featured' },
    { name: 'TESTIMONIALS', href: '#testimonials' },
    // { name: 'FAQ', href: '#faq' },
  ];

  // Handle scroll for sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when sidebar is open
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isSidebarOpen]);

  // Smooth scroll handler — scrolls to section and closes sidebar
  const scrollToSection = useCallback((e, href) => {
    e.preventDefault();
    setIsSidebarOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 px-6 md:px-12 lg:px-12 font-alegreya select-none transition-all duration-300 ${
          isScrolled ? 'py-4 bg-black/20 backdrop-blur-xl shadow-lg border-b border-white/10' : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto flex items-center justify-between">
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-3 cursor-pointer group">
            <img 
              src={symbolLogo} 
              alt="Richards Logo Symbol" 
              className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-110"
            />
            <span className="text-white text-2xl font-bold tracking-widest transition-colors duration-300 group-hover:text-ultimate-start">
              RICHARDS
            </span>
          </div>

          {/* Navigation Items (Desktop — visible at lg+) */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-gray-300 text-[15px] font-medium tracking-widest relative py-1 transition-all-300 hover:text-white after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-ultimate-start after:to-ultimate-end after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Actions (visible at md+) */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a
              href="#contacts"
              className="text-gray-300 text-[15px] font-medium tracking-widest transition-all-300 hover:text-white hover:scale-105"
            >
              CONTACTS
            </a>
            <button className="px-6 py-2 border border-gray-500 rounded-sm text-white text-[14px] font-bold tracking-widest uppercase transition-all-300 hover:border-ultimate-start hover:text-ultimate-start hover:shadow-[0_0_15px_rgba(251,194,41,0.2)] hover:scale-105 active:scale-95">
              SIGN IN
            </button>

            {/* Hamburger — visible at md to lg (desktop nav hidden, right actions visible) */}
            <button
              className="lg:hidden text-white focus:outline-none cursor-pointer transition-all-300 hover:text-ultimate-start"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Hamburger — visible below md (right actions hidden) */}
          <button
            className="md:hidden text-white focus:outline-none cursor-pointer transition-all-300 hover:text-ultimate-start"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open navigation menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════
          MOBILE SIDEBAR OVERLAY + DRAWER
          ═══════════════════════════════════════════════ */}

      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 z-[998] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* Sidebar drawer — slides from right */}
      <div
        className={`fixed top-0 right-0 z-[999] h-full w-[80%] md:w-[40%] transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Sidebar inner container with premium styling */}
        <div className="relative h-full bg-[#0b0c10]/95 backdrop-blur-xl shadow-[-8px_0_30px_rgba(247,149,38,0.08)] flex flex-col overflow-y-auto">
          
          {/* Gold gradient left border accent */}
          <div 
            className="absolute left-0 top-0 h-full w-[1.5px] pointer-events-none z-10"
            style={{ background: 'linear-gradient(180deg, #FBC229 0%, rgba(247, 137, 13, 0.3) 50%, transparent 100%)' }}
            aria-hidden="true"
          />

          {/* Close Button — top right */}
          <div className="flex justify-end p-6">
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="cursor-pointer transition-all-300 hover:scale-110 hover:rotate-90 focus:outline-none"
              aria-label="Close navigation menu"
            >
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="url(#closeGradient)">
                <defs>
                  <linearGradient id="closeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FBC229" />
                    <stop offset="100%" stopColor="#F7890D" />
                  </linearGradient>
                </defs>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col items-center space-y-2 px-6 mt-4 font-alegreya">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="w-full text-center py-4 text-gray-300 text-[15px] font-medium tracking-[0.2em] uppercase transition-all-300 hover:text-white relative group"
              >
                {/* Hover background glow */}
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-[#F7890D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10">{link.name}</span>
                
                {/* Bottom divider line with gradient fade */}
                <span 
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[1px] w-3/4"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(251, 194, 41, 0.15), transparent)' }}
                />
              </a>
            ))}

            {/* CONTACTS + SIGN IN — only visible when they're hidden from the navbar (< md) */}
            <div className="md:hidden w-full flex flex-col items-center space-y-2 pt-4">
              {/* Separator */}
              <div 
                className="w-1/2 h-[1px] mb-4"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(251, 194, 41, 0.25), transparent)' }}
              />

              <a
                href="#contacts"
                onClick={(e) => {
                  e.preventDefault();
                  setIsSidebarOpen(false);
                }}
                className="w-full text-center py-4 text-gray-300 text-[15px] font-medium tracking-[0.2em] uppercase transition-all-300 hover:text-white relative group"
              >
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-[#F7890D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10">CONTACTS</span>
              </a>

              <button
                onClick={() => setIsSidebarOpen(false)}
                className="w-[70%] mt-2 py-3 rounded-sm font-bold text-[14px] tracking-widest uppercase cursor-pointer transition-all-300 hover:shadow-[0_0_20px_rgba(251,194,41,0.25)] hover:scale-105 active:scale-95 gradient-border-btn-hero"
              >
                <span className="bg-gradient-to-b from-ultimate-start to-ultimate-end bg-clip-text text-transparent inline-block">
                  SIGN IN
                </span>
              </button>
            </div>
          </nav>

          {/* Bottom brand watermark */}
          <div className="mt-4 pb-8 flex flex-col items-center opacity-20 pointer-events-none select-none">
            <img 
              src={symbolLogo} 
              alt="" 
              className="h-8 w-auto object-contain mb-2"
              aria-hidden="true"
            />
            <span className="text-white text-xs tracking-[0.3em] font-bold">RICHARDS</span>
          </div>
        </div>
      </div>
    </>
  );
}
