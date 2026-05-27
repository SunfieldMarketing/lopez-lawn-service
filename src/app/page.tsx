"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle,
  Star,
  Shield,
  Award,
  Sparkles,
  Phone,
  MessageSquare,
  ChevronDown,
  MapPin,
  Clock,
  Mail,
  ArrowRight,
  Droplet,
  Flame,
  Layers,
  Scissors
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import MobileStickyContact from "@/components/MobileStickyContact";

export default function Home() {
  // FAQ accordion state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const services = [
    {
      title: "Lawn Care & Maintenance",
      description: "Precision lawn mowing, weed control, edging, trimming, cleanups, and core aeration. Keep your turf thick, green, and weed-free year-round.",
      icon: <Scissors className="w-6 h-6 text-emerald-400" />,
      features: ["Precision Edging", "Weekly/Bi-Weekly Mowing", "Yard Aeration", "Blowing & Cleanup"]
    },
    {
      title: "Sod Installation & Removal",
      description: "We scrape away old grass, prep the soil, adjust grading, and roll out premium fresh tall fescue turf for an instant, vibrant green yard.",
      icon: <Layers className="w-6 h-6 text-emerald-400" />,
      features: ["Grass/Sod Scraping", "Soil Prep & Grading", "Premium Tall Fescue", "Watering Schedule Setup"]
    },
    {
      title: "Sprinkler & Irrigation Repair",
      description: "Repair leaky valves, replace broken heads, fix PVC line breaks, and program timers. We tune your system to eliminate water waste.",
      icon: <Droplet className="w-6 h-6 text-emerald-400" />,
      features: ["Valve Replacements", "Line Leak Repairs", "Head Adjustments", "Timer Programming"]
    },
    {
      title: "Firewise Landscaping & Cover",
      description: "Create defensible space. We plant fire-resistant plants, tune drip lines, and install non-combustible lava rock in flowerbeds to mitigate fire hazards.",
      icon: <Flame className="w-6 h-6 text-emerald-400" />,
      features: ["FIREWISE Plantings", "Drip Tuning to Match", "Lava Rock Cover", "Combustible Mulch Removal"]
    },
    {
      title: "Landscape Rocks & Mulching",
      description: "Add texture and control weeds with professional delivery and installation of premium wood mulch, bark, lava rock, or river rock.",
      icon: <Layers className="w-6 h-6 text-emerald-400" />,
      features: ["Organic Mulch & Bark", "8+ Yards Lava Rock", "Decorative River Gravel", "Weed Barrier Installation"]
    },
    {
      title: "Weeding & Yard Cleanup",
      description: "Overgrown yard? We pull weeds, prune bushes, remove debris, haul dirt, and clear fire hazards. Immediate visual transformations.",
      icon: <Sparkles className="w-6 h-6 text-emerald-400" />,
      features: ["Heavy Weed Removal", "Pruning & Shrub Care", "Dirt & Waste Hauling", "Defensible Space Clearing"]
    }
  ];

  const faqs = [
    {
      q: "What services does Lopez Lawn Service provide?",
      a: "We offer professional lawn care (mowing, edging, weeding, aerating), sod removal and installation, sprinkler/irrigation repairs (valves, timers, pipe breaks), drip system adjustments, mulch and rock installation, firewise landscaping (creating defensible spaces), and general yard cleans/debris hauling."
    },
    {
      q: "Who owns the business and what is your experience?",
      a: "Lopez Lawn Service is owned and operated by Rodrigo L. Rodrigo established the business in 2017, but has been working in the trade since 2003 when he first started assisting his dad with his own landscaping business. That's over 22 years of family experience!"
    },
    {
      q: "What cities and areas do you serve?",
      a: "We proudly serve the greater Fresno area, including Fresno, Clovis, Sanger, Selma, Reedley, Kingsburg, Kerman, Madera, and foothill areas like Oakhurst."
    },
    {
      q: "Do you accept credit cards?",
      a: "Yes, we accept credit cards, debit cards, cash, and other electronic payments for your convenience. We are fully set up for easy, secure transactions."
    },
    {
      q: "What is FIREWISE landscaping and why do I need it?",
      a: "FIREWISE landscaping is designed to create a defensible buffer zone around your home to protect it from wildfires. This includes removing dry combustible mulches near your home's foundation and replacing them with non-combustible lava rock, planting fire-resistant plants, and tuning irrigation systems to keep defensive plants adequately watered. This is highly recommended for communities in foothill and forest areas like Oakhurst."
    },
    {
      q: "How can I request a free estimate?",
      a: "Getting an estimate is completely free and simple! Just fill out either of the lead forms on this page, or call/text Rodrigo directly at (559) 776-2901. We typically respond within a few hours to arrange a convenient site visit."
    }
  ];

  const servedCities = [
    { name: "Fresno", zip: "93703, 93722, 93727, 93720" },
    { name: "Clovis", zip: "93611, 93612, 93619" },
    { name: "Madera", zip: "93630, 93636, 93637" },
    { name: "Oakhurst", zip: "93614, 93644" },
    { name: "Sanger", zip: "93657" },
    { name: "Selma", zip: "93662" },
    { name: "Reedley", zip: "93654" },
    { name: "Kingsburg", zip: "93631" },
    { name: "Kerman", zip: "93630" },
    { name: "Coalinga", zip: "93210" },
  ];

  return (
    <div className="bg-slate-900 text-slate-100 min-h-screen selection:bg-emerald-500 selection:text-slate-950 font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/40">
        {/* Abstract backgrounds */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side text info */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold w-fit">
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span>Professional Family-Owned Service Since 2017</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Premium Lawn Care & Irrigation in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                  Fresno, CA
                </span>
              </h1>

              <p className="text-lg text-slate-300 max-w-2xl">
                Keep your lawn lush, green, and fire-safe. Led by owner Rodrigo L. with{" "}
                <span className="text-emerald-400 font-bold">20+ years of hands-on experience</span>. 
                We specialize in weekly maintenance, sod installation, sprinkler repair, and custom firewise landscaping.
              </p>

              {/* Trust Indicators */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-4">
                <div className="flex items-center gap-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                  <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center font-bold">
                    20+
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Years Experience</h4>
                    <p className="text-xs text-slate-400">Perfecting local lawns since 2003</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                  <div className="w-10 h-10 bg-amber-500/10 text-amber-400 rounded-full flex items-center justify-center font-bold">
                    5.0
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Top Yelp Rated</h4>
                    <p className="text-xs text-slate-400">Highly recommended in Central Valley</p>
                  </div>
                </div>
              </div>

              {/* Call and SMS CTA */}
              <div className="flex flex-wrap gap-4 mt-2">
                <a
                  href="tel:5597762901"
                  className="flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-4 rounded-xl shadow-lg hover:shadow-emerald-950/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <Phone className="w-5 h-5 text-white animate-pulse" />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-emerald-200">Call Rodrigo</span>
                    <span className="text-base font-black">(559) 776-2901</span>
                  </div>
                </a>
                <a
                  href="sms:5597762901?body=Hi%20Rodrigo,%20I'd%20like%20to%20get%20a%20free%20lawn%20care%20quote!"
                  className="flex items-center gap-3 bg-slate-850 hover:bg-slate-800 border border-slate-700 text-emerald-400 hover:text-emerald-300 font-extrabold px-6 py-4 rounded-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <MessageSquare className="w-5 h-5 text-emerald-400" />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-slate-400">Text Rodrigo</span>
                    <span className="text-base font-black">(559) 776-2901</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Right side lead capture form */}
            <div className="lg:col-span-5 w-full relative">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
              <LeadForm formId="hero-lead-form" buttonText="Claim Free Estimate Now" theme="glass" />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section (Colored, immediately under Hero) */}
      <section className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-6 shadow-md border-y border-emerald-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-around gap-6 text-center">
            {/* Yelp Badge */}
            <div className="flex items-center gap-2">
              <div className="flex text-amber-300">
                <Star className="w-5 h-5 fill-amber-300 stroke-amber-300" />
                <Star className="w-5 h-5 fill-amber-300 stroke-amber-300" />
                <Star className="w-5 h-5 fill-amber-300 stroke-amber-300" />
                <Star className="w-5 h-5 fill-amber-300 stroke-amber-300" />
                <Star className="w-5 h-5 fill-amber-300 stroke-amber-300" />
              </div>
              <span className="font-bold text-sm sm:text-base">5.0 Star Yelp Rated</span>
            </div>

            {/* Exp badge */}
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-200" />
              <span className="font-bold text-sm sm:text-base">Rodrigo L. (Owner) Established 2017</span>
            </div>

            {/* License & Insurance */}
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-amber-200" />
              <span className="font-bold text-sm sm:text-base">Fully Licensed & Insured Contractor</span>
            </div>

            {/* Credit Cards accepted */}
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-amber-200" />
              <span className="font-bold text-sm sm:text-base">All Major Credit Cards Accepted</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-28 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase tracking-widest text-emerald-400 font-extrabold mb-3">Our Offerings</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Professional Lawn & Landscaping Services
            </h3>
            <p className="text-slate-400 text-lg">
              We handle everything from simple lawn mowing to full yard transformations and complex sprinkler overhauls. 
              Our work is guaranteed to be fast, tidy, and built to last.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-emerald-500/5"
              >
                {/* Accent glow on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>

                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6 border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors duration-300">
                  {service.icon}
                </div>

                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                  {service.title}
                </h4>

                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="flex flex-col gap-2 mt-auto border-t border-slate-800/80 pt-4">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 font-bold px-6 py-3 rounded-lg border border-emerald-500/20 hover:border-transparent transition-all"
            >
              <span>Need a custom service? Let's discuss it</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="py-20 md:py-28 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual element */}
            <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
              <div className="relative w-full max-w-sm aspect-square bg-slate-950 rounded-3xl border border-slate-800 p-8 shadow-2xl flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl -mr-6 -mt-6"></div>
                
                <div>
                  <span className="text-5xl font-black text-emerald-500 block mb-2">22+</span>
                  <span className="text-sm uppercase tracking-wider text-slate-400 font-extrabold block">Years in Landscaping</span>
                  <p className="text-xs text-slate-500 mt-2">
                    Rodrigo L. started working with his dad in 2003, learning the trade from the roots up. Established Lopez Lawn Service in 2017.
                  </p>
                </div>

                <div className="border-t border-slate-850 pt-6 mt-6 flex flex-col gap-3">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span className="text-sm font-bold text-white">Owner Rodrigo on Every Job Site</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span className="text-sm font-bold text-white">Fast, Efficient, & Clean Cleanup</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span className="text-sm font-bold text-white">Strict Water Conservation Setup</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
                  <span>Yelp Claimed</span>
                  <div className="flex text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* Text description */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-left order-1 lg:order-2">
              <h2 className="text-xs uppercase tracking-widest text-emerald-400 font-extrabold">Why Lopez Lawn</h2>
              <h3 className="text-3xl sm:text-4xl font-black text-white">
                Family Heritage & Unmatched Efficiency
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">
                When you hire Lopez Lawn Service, you aren't just hiring a generic landscaping crew. You are partnering with Rodrigo L., a second-generation lawn expert. Having started working alongside his dad in 2003, Rodrigo understands how to customize irrigation schedules, handle tough Central Valley clay soils, install durable tall fescue lawns, and structure properties for optimal fire safety.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base mb-1">On-Time & Efficient</h4>
                    <p className="text-sm text-slate-400">
                      We understand your time is valuable. We arrive when scheduled, complete the work rapidly, and leave the property pristine.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base mb-1">Fire Safety & Clearance</h4>
                    <p className="text-sm text-slate-400">
                      Experienced in wildland-urban interface guidelines. We help clear combustible brush and install fire-safe materials.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Droplet className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base mb-1">Irrigation Expertise</h4>
                    <p className="text-sm text-slate-400">
                      From replacing faulty sprinkler valves to configuring efficient drip irrigation, we save water and keep plants thriving.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base mb-1">Detailed Estimates</h4>
                    <p className="text-sm text-slate-400">
                      Clear, honest pricing with zero hidden fees. We explain the work scope before any project begins.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area Section */}
      <section id="service-area" className="py-20 md:py-28 bg-slate-950 relative border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase tracking-widest text-emerald-400 font-extrabold mb-3">Coverage Zone</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Proudly Serving Fresno & Foothill Communities
            </h3>
            <p className="text-slate-400 text-lg">
              Lopez Lawn Service is centered in Fresno, CA, and provides complete coverage to adjacent towns, cities, and foothill areas. 
              Review our interactive service map and zip codes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Cities and Zip Codes List */}
            <div className="lg:col-span-5 flex flex-col gap-6 bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl justify-between">
              <div>
                <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-emerald-500" />
                  <span>Service Areas & Zip Codes</span>
                </h4>
                <p className="text-slate-400 text-xs sm:text-sm mb-6 leading-relaxed">
                  We frequently operate in Fresno County, Madera County, and Foothill zones. If you reside nearby and do not see your zip listed below, feel free to call us!
                </p>

                <div className="flex flex-col gap-3 overflow-y-auto max-h-[300px] pr-2">
                  {servedCities.map((city, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center py-2 px-3 bg-slate-950/60 rounded-lg border border-slate-850 hover:border-emerald-500/20 transition-all text-sm"
                    >
                      <span className="font-extrabold text-white">{city.name}</span>
                      <span className="text-emerald-400 font-medium text-xs text-right max-w-[200px] truncate" title={city.zip}>
                        {city.zip}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-6 mt-6">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-400">
                  <Clock className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-white block">Operating Schedule:</span>
                    <span>Monday - Saturday, 7:30 AM - 4:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Open Source Map */}
            <div className="lg:col-span-7 min-h-[450px]">
              <ServiceAreaMap />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 md:py-28 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase tracking-widest text-emerald-400 font-extrabold mb-3">Social Proof</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Real Reviews from Satisfied Customers
            </h3>
            <p className="text-slate-400 text-lg">
              Read how Lopez Lawn Service has helped local homeowners build beautiful yards and protect their properties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Geoff W. Testimonial (Featured Yelp review from Oakhurst) */}
            <div className="bg-slate-950 border border-slate-800/80 p-6 sm:p-8 rounded-2xl relative shadow-xl hover:shadow-emerald-500/5 transition-all">
              <span className="absolute top-6 right-8 text-6xl text-slate-800 font-serif leading-none select-none">“</span>
              
              <div className="flex text-amber-500 gap-1 mb-4">
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
              </div>

              <blockquote className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                "We used Lopez Lawn Service in the Oakhurst, CA area to plant new FIREWISE plants, adjust the existing sprinkler drip system to match the plants, and install 8 yards of non-combustible lava rock in the flowerbeds. They also fixed a water leak and removed combustible mulch. Their work was fast and efficient and they provided excellent service. We will definitely be calling them back as additional work is needed."
              </blockquote>

              <div className="border-t border-slate-900 pt-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center font-bold text-white">
                  GW
                </div>
                <div>
                  <cite className="not-italic font-bold text-white text-sm block">Geoff W.</cite>
                  <span className="text-xs text-slate-500">San Francisco, CA (Property in Oakhurst, CA)</span>
                </div>
              </div>
            </div>

            {/* Custom Review 2 */}
            <div className="bg-slate-950 border border-slate-800/80 p-6 sm:p-8 rounded-2xl relative shadow-xl hover:shadow-emerald-500/5 transition-all">
              <span className="absolute top-6 right-8 text-6xl text-slate-800 font-serif leading-none select-none">“</span>

              <div className="flex text-amber-500 gap-1 mb-4">
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
              </div>

              <blockquote className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                "Rodrigo is very quick to communicate and does fantastic work. He installed a new tall fescue lawn with a sprinkler system in our front yard. The turf looks thick and dark green. They cleaned up every bit of grass clippings and left it pristine. Excellent price and very professional."
              </blockquote>

              <div className="border-t border-slate-900 pt-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center font-bold text-white">
                  AG
                </div>
                <div>
                  <cite className="not-italic font-bold text-white text-sm block">Ashley G.</cite>
                  <span className="text-xs text-slate-500">Fresno, CA</span>
                </div>
              </div>
            </div>

            {/* Custom Review 3 */}
            <div className="bg-slate-950 border border-slate-800/80 p-6 sm:p-8 rounded-2xl relative shadow-xl hover:shadow-emerald-500/5 transition-all">
              <span className="absolute top-6 right-8 text-6xl text-slate-800 font-serif leading-none select-none">“</span>

              <div className="flex text-amber-500 gap-1 mb-4">
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
              </div>

              <blockquote className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                "I called for a quote on trimming 2 trees in my front yard and pulling out weeds. Rodrigo came the same day to look at it. He gave a very fair quote and got it done next morning. Fast, efficient, and super easy to work with."
              </blockquote>

              <div className="border-t border-slate-900 pt-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center font-bold text-white">
                  GG
                </div>
                <div>
                  <cite className="not-italic font-bold text-white text-sm block">Gina G.</cite>
                  <span className="text-xs text-slate-500">Madera, CA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faqs" className="py-20 md:py-28 bg-slate-950 relative border-t border-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs uppercase tracking-widest text-emerald-400 font-extrabold mb-3">Common Inquiries</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Frequently Asked Questions
            </h3>
            <p className="text-slate-400 text-base">
              Got questions about Lopez Lawn Service? Find quick answers regarding our services, coverage areas, pricing, and history below.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-6 text-left text-white hover:text-emerald-400 font-bold transition-colors cursor-pointer"
                  >
                    <span className="text-base sm:text-lg pr-4">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 transition-transform duration-200 flex-shrink-0 ${
                        isOpen ? "rotate-180 text-emerald-500" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? "max-h-[500px] border-t border-slate-800/80 bg-slate-950/30" : "max-h-0"
                    }`}
                  >
                    <p className="p-6 text-slate-300 text-sm sm:text-base leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Us Section with Final CTA Lead Form */}
      <section id="contact" className="py-20 md:py-28 bg-gradient-to-tr from-slate-950 via-slate-900 to-emerald-950/30 relative">
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -ml-20 -mt-20"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Contact Details & Info */}
            <div className="lg:col-span-6 flex flex-col gap-6 text-left">
              <h2 className="text-xs uppercase tracking-widest text-emerald-400 font-extrabold">Get In Touch</h2>
              <h3 className="text-4xl font-black text-white leading-tight">
                Ready to Start Your Project? Contact Rodrigo Today!
              </h3>
              <p className="text-slate-350 text-base">
                Whether you need weekly mowing, emergency sprinkler system repairs, or are designing a wildfire-safe firewise barrier, Rodrigo is ready to assist. Contact us to schedule your free property walkthrough.
              </p>

              <div className="flex flex-col gap-4 mt-4">
                <a
                  href="tel:5597762901"
                  className="flex items-center gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800 hover:border-emerald-500/20 transition-all group"
                >
                  <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-slate-500 font-bold">Call / Text Now</span>
                    <span className="text-lg font-black text-white">(559) 776-2901</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-slate-500 font-bold">Mailing Address</span>
                    <span className="text-base font-bold text-white">Fresno, CA 93703</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-slate-500 font-bold">Business Hours</span>
                    <span className="text-base font-bold text-white">Mon - Sat: 7:30 AM - 4:00 PM (Sunday Closed)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Lead Form */}
            <div className="lg:col-span-6 w-full">
              <LeadForm formId="footer-lead-form" buttonText="Submit Quote Request" theme="dark" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <MobileStickyContact />
    </div>
  );
}
