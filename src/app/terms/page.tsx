"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function TermsPage() {
  useEffect(() => {
    const lenis = new Lenis({ smoothWheel: true });

    function raf(t: number) {
      lenis.raf(t);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Menu logic identical to site pages
    const menuEl = document.getElementById("menu");
    const menuLinks = document.querySelectorAll(".menu-nav a");

    function openMenu() {
      if (!menuEl) return;
      menuEl.classList.add("open");
      document.body.style.overflow = "hidden";
      menuLinks.forEach((a, i) => {
        setTimeout(() => a.classList.add("in"), 120 + i * 70);
      });
    }

    function closeMenu() {
      if (!menuEl) return;
      menuEl.classList.remove("open");
      document.body.style.overflow = "";
      menuLinks.forEach(a => a.classList.remove("in"));
    }

    document.getElementById("burger")?.addEventListener("click", openMenu);
    document.querySelectorAll("[data-close-menu]").forEach(b => b.addEventListener("click", closeMenu));

    menuLinks.forEach(a => {
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (href && href.startsWith("/")) {
          closeMenu();
          window.location.href = href;
        } else if (href && href.startsWith("#")) {
          e.preventDefault();
          closeMenu();
          const target = document.querySelector(href);
          if (target) lenis.scrollTo(target as HTMLElement);
        }
      });
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="legal-page-wrapper">
      {/* OVERLAY MENU */}
      <div id="menu">
        <div className="backdrop" data-close-menu></div>
        <div className="panel">
          <div className="menu-inner">
            <div className="menu-top">
              <div className="brand-mark">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M4.8 5.6A9 9 0 0 0 4.8 18.4" />
                  <path d="M19.2 5.6a9 9 0 0 1 0 12.8" />
                </svg>
                <span>We Brand</span>
              </div>
              <button className="icon-close" data-close-menu aria-label="Close menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <nav className="menu-nav" id="menu-nav">
              <a href="/">Home</a>
              <a href="/about-us">About Us</a>
              <a href="/services">Services</a>
              <a href="/portfolio">Portfolio</a>
              <a href="/contact-us">Contact Us</a>
            </nav>
            <div className="menu-bottom">
              <a href="/contact-us" className="pill-btn light">
                Let's Talk
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <nav className="menu-social">
                <a href="#">Instagram</a>
                <a href="#">LinkedIn</a>
                <a href="#">Facebook</a>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* LEGAL HERO CONTAINER */}
      <section className="legal-hero-container">
        <div className="legal-hero">
          <header className="site-header legal-site-header" id="site-header">
            <div className="hdr-col hdr-left">
              <a href="/" className="brand-mark">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M4.8 5.6A9 9 0 0 0 4.8 18.4" />
                  <path d="M19.2 5.6a9 9 0 0 1 0 12.8" />
                </svg>
                <span>We Brand</span>
              </a>
            </div>
            <div className="hdr-col hdr-right">
              <a href="/contact-us" className="book-link">Let's Talk</a>
              <button className="burger" id="burger" aria-label="Toggle menu">
                <span></span>
                <span></span>
              </button>
            </div>
          </header>

          <div className="legal-hero-content">
            <div className="eyebrow light"><span className="dot"></span>Legal & Compliance</div>
            <h1 className="legal-title">Terms of Service</h1>
            <p className="legal-subtitle">
              These terms govern all client engagements, website platform usage, and service agreements executed with We Brand Media.
            </p>
            <div className="legal-meta-badge">Effective Date: July 2026</div>
          </div>
        </div>
      </section>

      {/* LEGAL CONTENT BODY */}
      <section className="legal-body-container">
        <div className="legal-body-grid">
          {/* QUICK NAV TOC */}
          <aside className="legal-toc">
            <h3>Table of Contents</h3>
            <nav>
              <a href="#acceptance">1. Acceptance of Terms</a>
              <a href="#services-scope">2. Services & Deliverables</a>
              <a href="#intellectual-property">3. Intellectual Property</a>
              <a href="#payment-terms">4. Payments & Billing</a>
              <a href="#confidentiality">5. Confidentiality</a>
              <a href="#limitation">6. Liability & Warranties</a>
              <a href="#governing-law">7. Governing Law</a>
            </nav>
          </aside>

          {/* MAIN DOCUMENT TEXT */}
          <div className="legal-content">
            <div className="legal-card" id="acceptance">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By commissioning project work, entering a service contract, or utilizing the digital platforms of We Brand Media ("We Brand", "Agency"), you agree to be legally bound by these Terms of Service.
              </p>
            </div>

            <div className="legal-card" id="services-scope">
              <h2>2. Services & Project Deliverables</h2>
              <p>
                All creative branding, Next.js web engineering, mobile UI design, and marketing campaigns are defined in individual Statement of Work (SOW) documents signed prior to project kickoff. Scope additions outside the SOW will be billed at standard hourly agency rates.
              </p>
            </div>

            <div className="legal-card" id="intellectual-property">
              <h2>3. Intellectual Property Rights</h2>
              <p>
                Upon final contract completion and receipt of full payment, all custom design source files, website code repositories, and brand identity assets become the sole property of the Client. We Brand retains non-exclusive rights to feature completed deliverables in our promotional agency portfolio.
              </p>
            </div>

            <div className="legal-card" id="payment-terms">
              <h2>4. Payment Terms & Billing</h2>
              <p>Unless specified otherwise in an executed contract, standard billing schedules require:</p>
              <ul>
                <li><strong>50% Initial Deposit:</strong> Required upon contract execution prior to project onboarding.</li>
                <li><strong>50% Final Payment:</strong> Due prior to final code deployment, domain launch, or source handoff.</li>
                <li>Invoices unpaid past 30 days are subject to a 1.5% late payment fee per month.</li>
              </ul>
            </div>

            <div className="legal-card" id="confidentiality">
              <h2>5. Mutual Confidentiality</h2>
              <p>
                Both We Brand and Client agree to protect non-public business strategies, trade secrets, data schemas, and proprietary assets disclosed during the project lifecycle with strict confidentiality.
              </p>
            </div>

            <div className="legal-card" id="limitation">
              <h2>6. Limitation of Liability</h2>
              <p>
                In no event shall We Brand Media be liable for indirect, incidental, or consequential damages arising from site hosting downtime, third-party API outages, or Client-managed code alterations. Total liability is limited strictly to the total fees paid by Client for the specific project.
              </p>
            </div>

            <div className="legal-card" id="governing-law">
              <h2>7. Governing Law & Dispute Resolution</h2>
              <p>
                These terms are governed by and construed in accordance with the laws of Tamil Nadu, India. Any disputes arising hereunder shall be subject to the exclusive jurisdiction of the courts in Coimbatore, India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="about-footer">
        <div className="footer-cols">
          <div className="footer-brand">
            <div className="brand-mark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M4.8 5.6A9 9 0 0 0 4.8 18.4" /><path d="M19.2 5.6a9 9 0 0 1 0 12.8" /></svg>
              <span>We Brand</span>
            </div>
            <p>Creative branding and digital marketing agency based in Coimbatore, helping brands build a strong digital presence.</p>
            <address>
              <a href="mailto:hello@webrandmedia.com">hello@webrandmedia.com</a>
              <a href="tel:+919876543210">+91 98765 43210</a>
              <span className="muted">Coimbatore, Tamil Nadu</span>
            </address>
          </div>
          <nav className="footer-nav">
            <h4>Services</h4>
            <ul>
              <li><a href="/services">Branding & Identity</a></li>
              <li><a href="/services">Website Design</a></li>
              <li><a href="/services">Digital Marketing</a></li>
              <li><a href="/services">Performance Marketing</a></li>
            </ul>
          </nav>
          <nav className="footer-nav">
            <h4>Company</h4>
            <ul>
              <li><a href="/about-us">About Us</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/portfolio">Portfolio</a></li>
              <li><a href="/contact-us">Contact Us</a></li>
            </ul>
          </nav>
          <div className="footer-newsletter">
            <h4>Newsletter</h4>
            <p>Subscribe for our latest news and resources.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email Address" required />
              <button type="submit" aria-label="Subscribe">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>
            </form>
            <div className="footer-socials">
              <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
              <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg></a>
              <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
              <a href="#" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2026 We Brand Media. All rights reserved.</div>
          <nav><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav>
        </div>
      </footer>
    </main>
  );
}
