"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, MessageSquare } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Why Choose Us", href: "#why-choose-us" },
    { name: "Service Area", href: "#service-area" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQs", href: "#faqs" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-900/90 backdrop-blur-md shadow-lg border-b border-slate-800 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col group">
            <span className="text-xl sm:text-2xl font-black tracking-tight text-white group-hover:text-emerald-400 transition-colors duration-200">
              LOPEZ <span className="text-emerald-500 font-extrabold">LAWN</span>
            </span>
            <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold -mt-1 block">
              Professional Service Since 2017
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-300 hover:text-white font-medium text-sm transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Call/Text Quick CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:5597762901"
              className="flex items-center gap-2 px-4 py-2 border border-emerald-500/30 hover:border-emerald-500 text-emerald-400 hover:text-white bg-emerald-500/10 hover:bg-emerald-600 rounded-lg text-sm font-semibold transition-all duration-200"
            >
              <Phone className="w-4 h-4" />
              <span>(559) 776-2901</span>
            </a>
            <a
              href="#contact"
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 hover:shadow-lg hover:shadow-amber-500/20 font-bold rounded-lg text-sm transition-all duration-200"
            >
              Get Free Estimate
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <a
              href="tel:5597762901"
              className="p-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              title="Call Lopez Lawn Service"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-300 hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden fixed inset-0 top-[57px] bg-slate-950/95 backdrop-blur-lg transition-transform duration-300 ease-in-out z-40 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col p-6 gap-6 h-full">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-semibold text-slate-300 hover:text-white border-b border-slate-900 pb-2"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3 mt-auto mb-16">
            <a
              href="tel:5597762901"
              className="flex items-center justify-center gap-2 w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-base shadow-md transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>Call: (559) 776-2901</span>
            </a>
            <a
              href="sms:5597762901?body=Hi%20Rodrigo,%20I'd%20like%20to%20get%20a%20free%20lawn%20care%20quote!"
              className="flex items-center justify-center gap-2 w-full py-3 bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold rounded-xl text-base border border-slate-700 transition-colors"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Text: (559) 776-2901</span>
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-base text-center transition-colors"
            >
              Request Free Estimate Form
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
