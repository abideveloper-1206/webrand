"use client";

import { useEffect, useState, useRef } from "react";
import Lenis from "lenis";
import Footer from "@/components/Footer";

function AnimatedSelect({ name, options, placeholder, required }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedLabel = options.find((o: any) => o.value === selected)?.label || placeholder;

  return (
    <div className="animated-select" ref={containerRef}>
      <input type="hidden" name={name} value={selected} required={required} />
      <div 
        className={`as-trigger ${isOpen ? "open" : ""} ${selected ? "has-value" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selectedLabel}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <div className={`as-dropdown ${isOpen ? "open" : ""}`}>
        {options.map((opt: any) => (
          <div 
            key={opt.value} 
            className={`as-option ${selected === opt.value ? "selected" : ""}`}
            onClick={() => { setSelected(opt.value); setIsOpen(false); }}
          >
            {opt.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ContactUs() {
  useEffect(() => {
    const lenis = new Lenis({ smoothWheel: true });
    function raf(t: number) { lenis.raf(t); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const name = fd.get("name") as string;
    const msg = fd.get("message") as string;
    if(!name || !msg) return alert("Please fill in the required fields.");
    const text = `Hi We Brand Media! I'm ${name}.\n\n${msg}`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <main className="contact-page">
      <header className="contact-hdr">
        <a href="/" className="back-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Back to Home
        </a>
        <div className="brand-mark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M4.8 5.6A9 9 0 0 0 4.8 18.4"/><path d="M19.2 5.6a9 9 0 0 1 0 12.8"/></svg>
          <span>We Brand</span>
        </div>
      </header>

      <section className="contact-hero">
        <div className="ch-text">
          <h1>DON'T SETTLE FOR ORDINARY.<br/>LET'S CHAT.</h1>
          <p>Partner with us for marketing that breaks through the noise.</p>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="cfs-grid">
          <div className="cfs-visual">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" alt="Team working together" className="cfs-img" />
          </div>
          <div className="cfs-form-box">
            <form className="cfs-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Name <span className="req">*</span></label>
                  <input type="text" name="name" placeholder="Enter your name" required />
                </div>
                <div className="form-group">
                  <label>Organization's Name <span className="req">*</span></label>
                  <input type="text" name="org" placeholder="Enter organization name" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Contact Number <span className="req">*</span></label>
                  <input type="tel" name="phone" placeholder="+91 Enter your number" required />
                </div>
                <div className="form-group">
                  <label>Email <span className="req">*</span></label>
                  <input type="email" name="email" placeholder="Email address" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Looking For <span className="req">*</span></label>
                  <AnimatedSelect 
                    name="service"
                    placeholder="—Please choose an option—"
                    required={true}
                    options={[
                      { value: "web", label: "Web Design & Dev" },
                      { value: "seo", label: "SEO & Marketing" },
                      { value: "branding", label: "Branding" }
                    ]}
                  />
                </div>
                <div className="form-group">
                  <label>Project Budget <span className="req">*</span></label>
                  <AnimatedSelect 
                    name="budget"
                    placeholder="—Please choose an option—"
                    required={true}
                    options={[
                      { value: "sm", label: "Below $5k" },
                      { value: "md", label: "$5k - $15k" },
                      { value: "lg", label: "$15k+" }
                    ]}
                  />
                </div>
              </div>
              <div className="form-group full">
                <label>Message</label>
                <textarea name="message" rows={4} placeholder="Tell us about your project..."></textarea>
              </div>
              <button type="submit" className="submit-btn">Submit</button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
