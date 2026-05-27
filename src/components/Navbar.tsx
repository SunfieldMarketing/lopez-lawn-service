"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu when clicking a nav link
  const close = () => setIsOpen(false);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Reviews", href: "#reviews" },
    { label: "Get a Quote", href: "#quote" },
  ];

  return (
    <>
      <header
        className={`bg-surface/90 backdrop-blur-md border-b border-outline-variant/30 sticky top-0 z-50 w-full transition-shadow duration-200 ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="flex justify-between items-center w-full px-6 md:px-8 max-w-7xl mx-auto h-20">
          {/* Logo */}
          <a
            href="#"
            className="font-headline-md text-headline-md font-bold text-primary tracking-tight shrink-0"
          >
            Lopez Lawn Service
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-label-md font-label-md transition-colors hover:text-primary ${
                  link.href === "#"
                    ? "text-primary border-b-2 border-primary pb-1"
                    : "text-on-surface-variant"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="flex items-center gap-md">
            <a
              href="tel:5597762901"
              className="hidden lg:flex items-center gap-xs px-lg py-sm bg-primary text-on-primary rounded-lg text-label-md font-label-md hover:shadow-lg transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-[20px]">phone</span>
              Call (559) 776-2901
            </a>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden p-2 text-on-surface-variant hover:text-primary transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              <span className="material-symbols-outlined text-[28px]">
                {isOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-0 z-40 transition-all duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-on-background/40 backdrop-blur-sm"
          onClick={close}
        />
        {/* Drawer Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-surface-container-lowest shadow-2xl flex flex-col transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center px-6 h-20 border-b border-outline-variant/30">
            <span className="font-headline-md font-bold text-primary text-lg">
              Lopez Lawn
            </span>
            <button onClick={close} className="p-2 text-on-surface-variant">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <nav className="flex flex-col p-6 gap-2 flex-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={close}
                className="text-body-md font-body-md py-3 px-4 rounded-xl hover:bg-surface-container hover:text-primary text-on-surface transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="p-6 border-t border-outline-variant/30 flex flex-col gap-3">
            <a
              href="tel:5597762901"
              className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-on-primary rounded-xl font-label-md text-label-md font-bold"
            >
              <span className="material-symbols-outlined text-[20px]">phone</span>
              Call (559) 776-2901
            </a>
            <a
              href="sms:5597762901?body=Hi%20Rodrigo,%20I'd%20like%20a%20free%20lawn%20care%20quote!"
              className="flex items-center justify-center gap-2 w-full py-3 bg-surface-container text-primary rounded-xl font-label-md text-label-md font-bold border border-outline-variant/50"
            >
              <span className="material-symbols-outlined text-[20px]">sms</span>
              Text Us Now
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
