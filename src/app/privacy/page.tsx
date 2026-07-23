"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function PrivacyPage() {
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
            <h1 className="legal-title">Privacy Policy</h1>
            <p className="legal-subtitle">
              At We Brand Media, transparency and client data protection are paramount. Learn how we collect, safeguard, and process your information.
            </p>
            <div className="legal-meta-badge">Last Updated: July 2026</div>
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
              <a href="#overview">1. Overview</a>
              <a href="#data-collection">2. Data We Collect</a>
              <a href="#data-usage">3. How We Use Data</a>
              <a href="#cookies">4. Cookies & Analytics</a>
              <a href="#data-security">5. Data Security</a>
              <a href="#client-rights">6. Your Rights</a>
              <a href="#contact-legal">7. Contact Us</a>
            </nav>
          </aside>

          {/* MAIN DOCUMENT TEXT */}
          <div className="legal-content">
            <div className="legal-card" id="overview">
              <h2>1. Overview</h2>
              <p>
                We Brand Media ("We Brand", "we", "us", or "our") operates as a digital branding and web engineering agency based in Coimbatore, Tamil Nadu. This Privacy Policy outlines our standards and practices for managing personal and business data across our website and client services.
              </p>
            </div>

            <div className="legal-card" id="data-collection">
              <h2>2. Information We Collect</h2>
              <p>We may collect information directly from you when you submit project inquiries, book consultations, or subscribe to our agency newsletter:</p>
              <ul>
                <li><strong>Contact Identifiers:</strong> Name, professional email address, phone number, and company name.</li>
                <li><strong>Project Requirements:</strong> Project scope briefs, budget ranges, and strategic requirements submitted via our contact form.</li>
                <li><strong>Technical Telemetry:</strong> IP addresses, browser types, device specifications, and page analytics collected via automated server logs.</li>
              </ul>
            </div>

            <div className="legal-card" id="data-usage">
              <h2>3. How We Use Your Data</h2>
              <p>Collected information is strictly utilized to deliver high-quality agency services and improve site user experience:</p>
              <ul>
                <li>Formulating project proposals, technical estimates, and service contracts.</li>
                <li>Communicating ongoing development milestones and support updates.</li>
                <li>Analyzing site traffic metrics to optimize performance and UI responsiveness.</li>
              </ul>
            </div>

            <div className="legal-card" id="cookies">
              <h2>4. Cookies & Web Analytics</h2>
              <p>
                Our platform utilizes essential cookies and privacy-respecting analytics tools to examine aggregated visitor interactions. You can modify your browser settings at any time to reject non-essential cookies without affecting your access to our core website.
              </p>
            </div>

            <div className="legal-card" id="data-security">
              <h2>5. Data Protection & Security</h2>
              <p>
                We implement industry-standard encryption protocols (HTTPS/SSL), secure cloud infrastructure, and strict role-based access control measures to prevent unauthorized data access, disclosure, or alteration.
              </p>
            </div>

            <div className="legal-card" id="client-rights">
              <h2>6. Your Data Rights</h2>
              <p>
                You retain full ownership of your business data. You have the right to request access to, correction of, or permanent deletion of your personal records stored in our agency databases at any time.
              </p>
            </div>

            <div className="legal-card" id="contact-legal">
              <h2>7. Contact Our Data Office</h2>
              <p>For any privacy inquiries, data deletion requests, or legal notices, please reach out to our team:</p>
              <address className="legal-contact-address">
                <strong>We Brand Media Privacy Desk</strong><br />
                Coimbatore, Tamil Nadu, India<br />
                Email: <a href="mailto:privacy@webrandmedia.com">privacy@webrandmedia.com</a><br />
                Phone: <a href="tel:+919876543210">+91 98765 43210</a>
              </address>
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
