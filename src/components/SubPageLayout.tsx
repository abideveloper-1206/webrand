"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";

export default function SubPageLayout({ 
  children,
  heroContent
}: { 
  children: React.ReactNode,
  heroContent?: React.ReactNode
}) {
  useEffect(() => {
    // Lenis smooth scroll
    const lenis = new Lenis({ smoothWheel: true });
    function raf(t: number) { lenis.raf(t); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    window.scrollTo(0, 0);

    let lockCount = 0;
    function lockScroll() {
      lockCount++;
      lenis.stop();
      document.documentElement.classList.add("locked");
      document.body.classList.add("locked");
    }
    function unlockScroll() {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) {
        lenis.start();
        document.documentElement.classList.remove("locked");
        document.body.classList.remove("locked");
      }
    }

    // Menu Logic
    const menuEl = document.getElementById("menu");
    const menuLinks = document.querySelectorAll("#menu .menu-nav a");

    function openMenu() {
      if (!menuEl) return;
      menuEl.classList.add("open");
      lockScroll();
      menuLinks.forEach((a, i) => {
        setTimeout(() => a.classList.add("in"), 120 + i * 70);
      });
    }
    function closeMenu() {
      if (!menuEl) return;
      menuEl.classList.remove("open");
      unlockScroll();
      menuLinks.forEach(a => a.classList.remove("in"));
    }

    const burger = document.getElementById("burger");
    if (burger) {
      burger.addEventListener("click", openMenu);
    }
    
    document.querySelectorAll("[data-close-menu]").forEach(b => b.addEventListener("click", closeMenu));

    const bookBtn = document.getElementById("menu-book-btn");
    if (bookBtn) {
      bookBtn.addEventListener("click", () => {
        closeMenu();
        setTimeout(() => { window.location.href = "/contact-us"; }, 200);
      });
    }

    menuLinks.forEach(a => {
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (href && href.startsWith("/")) {
          closeMenu();
          window.location.href = href;
        } else if (href && href.startsWith("#")) {
          // If it's a hash link on a subpage, navigate to home then hash, or just close
          closeMenu();
          window.location.href = "/" + href;
        }
      });
    });

    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (menuEl?.classList.contains("open")) closeMenu();
      }
    };
    window.addEventListener("keydown", handleKeydown);

    return () => {
      if (burger) burger.removeEventListener("click", openMenu);
      window.removeEventListener("keydown", handleKeydown);
      lenis.destroy();
    };
  }, []);

  return (
    <main className="portfolio-page-wrapper">
      
        {/* MENU OVERLAY */}
      <div id="menu">
        <div className="backdrop" data-close-menu></div>
        <div className="panel">
          <div className="menu-inner">
            <div className="menu-top">
              <div className="brand-mark">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M4.8 5.6A9 9 0 0 0 4.8 18.4" /><path d="M19.2 5.6a9 9 0 0 1 0 12.8" /></svg>
                <span>We Brand</span>
              </div>
              <button className="icon-close" data-close-menu aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
            </div>
            <nav className="menu-nav" id="menu-nav">
              <a href="/about-us">About Us</a>
              <a href="/services">Services</a>
              <a href="/portfolio">Portfolio</a>
              <a href="/#testimonials">Reviews</a>
            </nav>
            <div className="menu-bottom">
              <button className="pill-btn light" id="menu-book-btn">Let's Talk <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
              <nav className="menu-social"><a href="#">Instagram</a><a href="#">LinkedIn</a><a href="#">Facebook</a></nav>
            </div>
          </div>
        </div>
      </div>

      {heroContent && (
        <section className="portfolio-hero-container">
          <div className="portfolio-hero">
            <header className="site-header portfolio-site-header" id="site-header">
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

            <div className="portfolio-hero-bg-overlay"></div>
            <div className="portfolio-hero-content">
              {heroContent}
            </div>
          </div>
        </section>
      )}

      {children}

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
              <li><a href="/services/branding-identity-design">Branding & Identity</a></li>
              <li><a href="/services/website-design-development">Website Design</a></li>
              <li><a href="/services/ui-ux-design">UI/UX Design</a></li>
              <li><a href="/services/mobile-app-development">Mobile App Dev</a></li>
              <li><a href="/services/digital-marketing">Digital Marketing</a></li>
              <li><a href="/services/social-media-marketing">Social Media</a></li>
              <li><a href="/services/video-production">Video Production</a></li>
              <li><a href="/services/performance-marketing">Performance Marketing</a></li>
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
