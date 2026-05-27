"use client";

import { useState, useEffect } from "react";
import { Phone, MessageSquare } from "lucide-react";

export default function MobileStickyContact() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button bar only after scrolling down 200px
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 py-3 bg-slate-950/80 backdrop-blur-md border-t border-slate-800 transition-all duration-300 transform shadow-xl flex gap-3
        ${isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 pointer-events-none"}`}
    >
      <a
        href="tel:5597762901"
        className="flex-1 flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl text-base shadow-md active:scale-98 transition-all"
      >
        <Phone className="w-5 h-5 text-white animate-pulse" />
        <span>Call Rodrigo</span>
      </a>
      <a
        href="sms:5597762901?body=Hi%20Rodrigo,%20I'd%20like%20to%20get%20a%20free%20lawn%20care%20quote!"
        className="flex-1 flex items-center justify-center gap-2 py-3 bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold rounded-xl text-base border border-slate-700 active:scale-98 transition-all"
      >
        <MessageSquare className="w-5 h-5 text-emerald-400" />
        <span>Text Now</span>
      </a>
    </div>
  );
}
