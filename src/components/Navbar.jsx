import React from 'react';
import symbolLogo from '../assets/Symbol.png';

export default function Navbar() {
  const navLinks = [
    { name: 'PRICING', href: '#pricing' },
    { name: 'HOW IT WORKS', href: '#how-it-works' },
    { name: 'FEATURED', href: '#featured' },
    { name: 'GIFT CARDS', href: '#gift-cards' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-6 py-6 md:px-12 lg:px-24 font-alegreya select-none bg-transparent">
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

        {/* Navigation Items (Desktop) */}
        <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-300 text-[15px] font-medium tracking-widest relative py-1 transition-all-300 hover:text-white after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-ultimate-start after:to-ultimate-end after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-6 lg:space-x-8">
          <a
            href="#contacts"
            className="hidden sm:inline-block text-gray-300 text-[15px] font-medium tracking-widest transition-all-300 hover:text-white hover:scale-105"
          >
            CONTACTS
          </a>
          <button className="px-6 py-2 border border-gray-500 rounded-sm text-white text-[14px] font-bold tracking-widest uppercase transition-all-300 hover:border-ultimate-start hover:text-ultimate-start hover:shadow-[0_0_15px_rgba(251,194,41,0.2)] hover:scale-105 active:scale-95">
            SIGN IN
          </button>
        </div>
      </div>
    </nav>
  );
}
