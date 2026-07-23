"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [zoomScale, setZoomScale] = useState(0.5);

  useEffect(() => {
    const lenis = new Lenis({ smoothWheel: true });

    function raf(t: number) {
      lenis.raf(t);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Scroll zoom effect for circular hero image
    const handleScroll = () => {
      const zoomSection = document.getElementById("scroll-zoom-section");
      if (zoomSection) {
        const rect = zoomSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const progress = Math.min(Math.max((windowHeight - rect.top) / windowHeight, 0), 1);
        const newScale = 0.45 + progress * 0.75;
        setZoomScale(Math.min(newScale, 1.0));
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Menu logic identical to homepage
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
      window.removeEventListener("scroll", handleScroll);
      lenis.destroy();
    };
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const circle = card.querySelector(".card-explore-circle") as HTMLElement;
    if (circle) {
      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;
    }
  };

  const projects = [
    {
      id: "aura-luxury",
      title: "Aura Luxury Editorial",
      category: "Branding",
      year: "2026",
      client: "Aura Paris",
      img: "/portfolio/fashion_aura.png",
      tag: "Brand Identity & E-Commerce",
      desc: "A high-fashion luxury digital store engineered with Next.js, 3D product previews, and bespoke typography."
    },
    {
      id: "neo-fintech",
      title: "NeoBank Pro Platform",
      category: "Mobile Apps",
      year: "2025",
      client: "NeoBank International",
      img: "/portfolio/fintech_neobank.png",
      tag: "Mobile App UI/UX & React Native",
      desc: "Futuristic mobile banking app featuring dark neon glassmorphism, instant biometric pay, and crypto analytics."
    },
    {
      id: "pulse-saas",
      title: "Pulse AI Analytics Dashboard",
      category: "Web Development",
      year: "2025",
      client: "Pulse Technologies",
      img: "/portfolio/saas_pulse.png",
      tag: "Next.js & Realtime Data Engine",
      desc: "Enterprise-grade SaaS dashboard providing realtime predictive AI insights and custom interactive charts."
    },
    {
      id: "zenith-motion",
      title: "Zenith 3D Motion Identity",
      category: "UI/UX Design",
      year: "2024",
      client: "Zenith Studios",
      img: "/portfolio/motion_zenith.png",
      tag: "3D Motion & WebGL Interaction",
      desc: "Immersive 3D interactive web experience showcasing abstract geometric sculptures and spatial audio."
    }
  ];

  const categories = ["All", "Branding", "Web Development", "Mobile Apps", "UI/UX Design"];

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <main className="portfolio-page-wrapper">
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
              <a href="/portfolio" className="active">Portfolio</a>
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

      {/* PORTFOLIO HERO CONTAINER */}
      <section className="portfolio-hero-container">
        <div className="portfolio-hero">
          {/* SITE HEADER INSIDE DARK HERO CARD */}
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
          

            {/* 2-LINE MAIN HEADING */}
            <h1 className="hero-main-title hover-title-wave" aria-label="Crafting Digital Legacies.">
              <span className="hover-word">
                {"Crafting Digital".split("").map((char, i) => (
                  <span key={i} className="hover-char" style={{ "--char-i": i } as React.CSSProperties}>{char}</span>
                ))}
              </span>
              <br />
              <span className="hover-word">
                {"Legacies.".split("").map((char, i) => (
                  <span key={i} className="hover-char" style={{ "--char-i": i + 16 } as React.CSSProperties}>{char}</span>
                ))}
              </span>
            </h1>

            <p className="portfolio-hero-tagline">
              Explore our curated gallery of market-dominating brand identities, Next.js web platforms, mobile products, and high-octane creative campaigns.
            </p>

            {/* HERO FEATURED SHOWCASE IMAGE FRAME */}
            <div className="about-hero-image-frame portfolio-hero-frame">
              <img src="/portfolio/hero_main.png" alt="Featured Portfolio Studio Showcase" className="about-hero-img" />
              <div className="about-hero-badge">
                <span className="badge-num">50+</span>
                <span className="badge-txt">Flagship Projects Delivered</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE SCROLL-EXPAND CIRCULAR IMAGE ANIMATION SECTION */}
      <section className="scroll-zoom-section" id="scroll-zoom-section">
        <div className="zoom-sticky-wrapper">
          <div className="zoom-text-prompt">
            <div className="eyebrow dark"><span className="dot"></span>Scroll Down to Unfold Showcase</div>
          </div>
          
          <div
            className="zoom-image-mask"
            style={{
              transform: `scale(${zoomScale})`,
              borderRadius: zoomScale > 0.9 ? "var(--radius-card-lg)" : "50%",
            }}
          >
            <img src="/portfolio/fashion_aura.png" alt="Aura Luxury Editorial Showcase" className="zoom-img" />
            <div className="zoom-overlay-badge">
              <span className="badge-tag">FLAGSHIP SHOWCASE</span>
              <h2>AURA PARIS — LUXURY DIGITAL EDITORIAL</h2>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING PORTFOLIO STACK SECTION */}
      <section className="floating-portfolio-stack">
        <div className="section-header-center">
          <div className="eyebrow dark"><span className="dot"></span>Curated Portfolio</div>
          <h2 className="section-title">Masterpieces Engineered for Growth.</h2>
        </div>

        {/* CATEGORY FILTER TABS */}
        <div className="portfolio-filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`pf-tab-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FLOATING CARDS LIST WITH MOUSE-FOLLOWING CIRCULAR HOVER OVERLAY */}
        <div className="floating-projects-list">
          {filteredProjects.map((project, idx) => (
            <a
              href="/contact-us"
              key={project.id}
              className="floating-project-card"
              onMouseMove={handleCardMouseMove}
              style={{ "--stack-idx": idx } as React.CSSProperties}
            >
              {/* CIRCULAR EXPLORE HOVER BADGE (FOLLOWS MOUSE OVER ENTIRE CARD) */}
              <div className="card-explore-circle">
                <span>Explore</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </div>

              <div className="p-card-media">
                <img src={project.img} alt={project.title} />
                <span className="p-card-badge">{project.tag}</span>
              </div>

              <div className="p-card-content">
                <div className="p-card-meta">
                  <span className="p-client">{project.client}</span>
                  <span className="p-year">{project.year}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* INNOVATIVE CONTACT CALLOUT */}
      <section className="innovative-contact about-contact-callout">
        <div className="innovative-contact-box" id="innovative-contact-box">
          <div className="inc-left">
            <div className="inc-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" stroke="none" />
              </svg>
            </div>
            <div className="inc-text">
              <h3>Have a groundbreaking project in mind?</h3>
              <p>Let's collaborate and turn your vision into an award-winning digital experience.</p>
            </div>
          </div>
          <div className="inc-right">
            <a href="/contact-us" className="inc-btn">Start A Project</a>
            <a href="/contact-us" className="inc-arrow-btn" aria-label="Contact Us">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="19" x2="19" y2="5"></line>
                <polyline points="9 5 19 5 19 15"></polyline>
              </svg>
            </a>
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
