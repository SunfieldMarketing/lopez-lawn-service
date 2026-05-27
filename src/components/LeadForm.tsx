"use client";

import { useState } from "react";

interface LeadFormProps {
  formId: string;
  buttonText?: string;
  theme?: "light" | "dark" | "glass";
}

export default function LeadForm({ formId, buttonText = "Get My Free Quote", theme = "light" }: LeadFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const servicesList = [
    "Weekly/Bi-weekly Lawn Mowing",
    "Sod Installation / Grass Replacement",
    "Sprinkler & Irrigation Repair",
    "Drip System Tuning & Leak Repair",
    "Weed Control & Fertilization",
    "Mulch or Lava Rock Installation",
    "Firewise Landscaping & Brush Clearance",
    "Yard Clean-Up & Waste Removal",
    "Other Landscaping Project",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission to a lead routing tool / email system
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        address: "",
        service: "",
        message: "",
      });
    }, 1200);
  };

  const inputStyles = `w-full px-4 py-3 rounded-lg border text-base outline-none transition-all duration-200 
    ${
      theme === "dark"
        ? "bg-slate-900 border-slate-700 text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
        : theme === "glass"
        ? "bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
        : "bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
    }`;

  const labelStyles = `block text-sm font-semibold mb-1 ${
    theme === "dark" || theme === "glass" ? "text-slate-200" : "text-slate-700"
  }`;

  if (submitted) {
    return (
      <div className={`p-8 rounded-2xl text-center flex flex-col items-center justify-center h-full min-h-[350px] shadow-lg animate-fade-in
        ${theme === "dark" ? "bg-slate-900 border border-slate-800 text-slate-100" : theme === "glass" ? "glass-panel text-white" : "bg-white text-slate-800"}`}>
        <div className="w-16 h-16 bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-500 dark:text-emerald-400 rounded-full flex items-center justify-center mb-4 ring-8 ring-emerald-500/5">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
        <p className="text-slate-500 dark:text-slate-300 max-w-sm">
          Rodrigo will review your request and contact you within 24 hours to schedule your free estimate.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors duration-200"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      id={formId}
      onSubmit={handleSubmit}
      className={`p-6 sm:p-8 rounded-2xl shadow-xl flex flex-col gap-4 border transition-all duration-300
        ${theme === "dark" 
          ? "bg-slate-950 border-slate-800 text-slate-100" 
          : theme === "glass" 
          ? "glass-panel border-white/10 text-white shadow-2xl" 
          : "bg-white border-slate-100 text-slate-800"
        }`}
    >
      <div>
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-1">
          {theme === "glass" ? "Request a Free Quote" : "Get Your Free Quote"}
        </h3>
        <p className={`text-sm ${theme === "glass" ? "text-slate-300" : "text-slate-500"}`}>
          Fast service & detailed onsite estimates. No obligation!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${formId}-name`} className={labelStyles}>Name *</label>
          <input
            id={`${formId}-name`}
            type="text"
            required
            placeholder="Your full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={inputStyles}
          />
        </div>
        <div>
          <label htmlFor={`${formId}-phone`} className={labelStyles}>Phone Number *</label>
          <input
            id={`${formId}-phone`}
            type="tel"
            required
            placeholder="(559) 000-0000"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={inputStyles}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${formId}-email`} className={labelStyles}>Email Address</label>
          <input
            id={`${formId}-email`}
            type="email"
            placeholder="name@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={inputStyles}
          />
        </div>
        <div>
          <label htmlFor={`${formId}-address`} className={labelStyles}>Service Address *</label>
          <input
            id={`${formId}-address`}
            type="text"
            required
            placeholder="Address, City, ZIP"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className={inputStyles}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-service`} className={labelStyles}>Service Needed *</label>
        <select
          id={`${formId}-service`}
          required
          value={formData.service}
          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
          className={inputStyles}
        >
          <option value="" disabled className="text-slate-400">Select a service...</option>
          {servicesList.map((service, index) => (
            <option key={index} value={service} className="text-slate-800">
              {service}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${formId}-message`} className={labelStyles}>Message / Details</label>
        <textarea
          id={`${formId}-message`}
          rows={3}
          placeholder="Tell us about your project (e.g. yard size, sprinkler issues, gate access...)"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={inputStyles}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 transform active:scale-98 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer
          ${theme === "glass" 
            ? "bg-amber-500 hover:bg-amber-600 text-slate-950 focus:ring-amber-400 focus:ring-offset-2 focus:ring-2" 
            : "bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-2"
          } ${isSubmitting ? "opacity-75 cursor-not-allowed" : ""}`}
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Routing Lead...
          </>
        ) : (
          buttonText
        )}
      </button>
    </form>
  );
}
