import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {/* Brand Section */}
        <div className="flex flex-col gap-3">
          <span className="text-xl font-black text-white tracking-tight">
            LOPEZ <span className="text-emerald-500 font-extrabold">LAWN</span>
          </span>
          <p className="text-sm text-slate-500 max-w-xs">
            Professional lawn care, custom sod installation, sprinkler repair, and firewise landscaping in Fresno and surrounding areas.
          </p>
          <span className="text-xs font-semibold text-emerald-500 uppercase tracking-widest mt-1">
            Licensed & Insured
          </span>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white font-bold text-base mb-1">Contact Info</h4>
          <a href="tel:5597762901" className="flex items-center gap-2 hover:text-white transition-colors text-sm">
            <Phone className="w-4 h-4 text-emerald-500" />
            <span>(559) 776-2901</span>
          </a>
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-emerald-500" />
            <span>Fresno, CA 93703</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-emerald-500" />
            <div>
              <p>Mon - Sat: 7:30 AM - 4:00 PM</p>
              <p className="text-slate-500 text-xs">Sunday: Closed</p>
            </div>
          </div>
        </div>

        {/* Service Quick Links */}
        <div className="flex flex-col gap-2">
          <h4 className="text-white font-bold text-base mb-2">Popular Services</h4>
          <a href="#services" className="hover:text-white text-sm transition-colors">Lawn Mowing & Edging</a>
          <a href="#services" className="hover:text-white text-sm transition-colors">Sod Installation & Removal</a>
          <a href="#services" className="hover:text-white text-sm transition-colors">Sprinkler Repair & Adjustments</a>
          <a href="#services" className="hover:text-white text-sm transition-colors">Drip System Leak Fixes</a>
          <a href="#services" className="hover:text-white text-sm transition-colors">Firewise Plants & Lava Rock</a>
          <a href="#services" className="hover:text-white text-sm transition-colors">Yard Cleans & Weeding</a>
        </div>

        {/* AI & Search Engine Discovery Files (Crucial SEO requirement) */}
        <div className="flex flex-col gap-3 bg-slate-900/50 border border-slate-800/80 p-4 rounded-xl">
          <h4 className="text-white font-bold text-sm tracking-wide uppercase text-emerald-400">SEO & AI Directories</h4>
          <p className="text-xs text-slate-500 leading-normal">
            We provide clean formats of our website for search engine crawlers and AI-based Large Language Models.
          </p>
          <div className="flex flex-col gap-2 text-xs">
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors text-slate-400"
            >
              <span>LLMs Discovery (llms.txt)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors text-slate-400"
            >
              <span>XML Sitemap</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="/mirrors/master-index.md"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors text-slate-400"
            >
              <span>Markdown Mirror Index</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
        <p>&copy; {currentYear} Lopez Lawn Service. All rights reserved.</p>
        <p>
          Created in compliance with local Fresno, CA guidelines. Proudly serving Fresno & Madera Counties.
        </p>
      </div>
    </footer>
  );
}
