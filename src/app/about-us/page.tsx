"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";

export default function AboutUsPage() {
  const [activeTimeline, setActiveTimeline] = useState("2026");

  useEffect(() => {
    const lenis = new Lenis({ smoothWheel: true });
    function raf(t: number) {
      lenis.raf(t);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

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

    return () => lenis.destroy();
  }, []);

  const timelineData = {
    "2018": {
      title: "The Genesis",
      desc: "Founded in Coimbatore with a vision to revolutionize brand identities and digital marketing for ambitious local businesses.",
      stats: "15+ Early Adopter Clients",
      chip: "Founding Era"
    },
    "2020": {
      title: "Full-Stack Expansion",
      desc: "Expanded into high-performance custom web app development, UI/UX engineering, and performance marketing funnels.",
      stats: "120+ Digital Platforms Launched",
      chip: "Tech Growth"
    },
    "2023": {
      title: "Next-Gen Creative Studio",
      desc: "Integrated cinematic video production, 3D motion design, and enterprise-grade Next.js web applications into our core offerings.",
      stats: "350+ Projects & National Reach",
      chip: "Creative Scale"
    },
    "2026": {
      title: "Market Leaders",
      desc: "Recognized as Coimbatore's premier digital agency, scaling 500+ brands with ROI-focused creative and technical excellence.",
      stats: "500+ Active Client Portfolio",
      chip: "Current Milestone"
    }
  };

  const currentTimeline = timelineData[activeTimeline as keyof typeof timelineData];

  return (
    <main className="about-page-wrapper">
      {/* OVERLAY MENU (EXACT HOMEPAGE OVERLAY MATCH) */}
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

      {/* HERO SECTION WITH HEADER EMBEDDED INSIDE THE DARK BLUE CARD */}
      <section className="about-hero-container">
        <div className="about-hero">
          {/* HEADER INSIDE DARK HERO CARD */}
          <header className="site-header about-site-header" id="site-header">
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

          <div className="about-hero-bg-overlay"></div>
          <div className="about-hero-content">
          

            <h1 className="hero-main-title hover-title-wave" aria-label="Who We Are.">
              <span className="hover-word">
                {"Who".split("").map((char, i) => (
                  <span key={i} className="hover-char" style={{ "--char-i": i } as React.CSSProperties}>{char}</span>
                ))}
              </span>
              &nbsp;
              <span className="hover-word">
                {"We".split("").map((char, i) => (
                  <span key={i} className="hover-char" style={{ "--char-i": i + 3 } as React.CSSProperties}>{char}</span>
                ))}
              </span>
              &nbsp;
              <span className="hover-word">
                {"Are.".split("").map((char, i) => (
                  <span key={i} className="hover-char" style={{ "--char-i": i + 5 } as React.CSSProperties}>{char}</span>
                ))}
              </span>
            </h1>

            <p className="about-hero-tagline">
              We are a high-octane team of designers, engineers, and digital marketers based in Coimbatore, transforming ambitious ideas into market-dominating brand experiences.
            </p>

            <div className="about-hero-image-frame">
              <img src="/about/hero_studio.png" alt="We Brand Media Studio" className="about-hero-img" />
              <div className="about-hero-badge">
                <span className="badge-num">500+</span>
                <span className="badge-txt">Brands Scaled Nationwide</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INFINITE ANIMATED TICKER STREAM */}
      <section className="animated-metrics-ticker">
        <div className="ticker-track">
          <div className="ticker-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ticker-icon"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            <span>500+ PROJECTS DELIVERED</span>
          </div>
          <div className="ticker-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ticker-icon"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span>98% CLIENT RETENTION</span>
          </div>
          <div className="ticker-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ticker-icon"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            <span>10+ YEARS INDUSTRY MASTERY</span>
          </div>
          <div className="ticker-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ticker-icon"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
            <span>2500+ ENGAGED GROWTH CLIENTS</span>
          </div>
          <div className="ticker-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ticker-icon"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            <span>COIMBATORE & NATIONWIDE</span>
          </div>

          {/* DUPLICATE FOR INFINITE LOOP */}
          <div className="ticker-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ticker-icon"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            <span>500+ PROJECTS DELIVERED</span>
          </div>
          <div className="ticker-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ticker-icon"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span>98% CLIENT RETENTION</span>
          </div>
          <div className="ticker-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ticker-icon"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            <span>10+ YEARS INDUSTRY MASTERY</span>
          </div>
          <div className="ticker-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ticker-icon"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
            <span>2500+ ENGAGED GROWTH CLIENTS</span>
          </div>
          <div className="ticker-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ticker-icon"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z"/></svg>
            <span>COIMBATORE & NATIONWIDE</span>
          </div>
        </div>
      </section>

    

      {/* CORE VALUES & PHILOSOPHY */}
      <section className="about-philosophy-section">
        <div className="section-header-center">
          <div className="eyebrow dark"><span className="dot"></span>Our Philosophy</div>
          <h2 className="section-title">Driven by Innovation, Defined by Impact.</h2>
        </div>

        <div className="philosophy-grid">
          <div className="philosophy-card">
            <div className="phil-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </div>
            <span className="card-chip">#01</span>
            <h3>Artistry Meets Code</h3>
            <p>We combine high-end fashion editorial aesthetics with ultra-fast modern web technology to build experiences that stun visitors and convert instantly.</p>
          </div>

          <div className="philosophy-card">
            <div className="phil-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            </div>
            <span className="card-chip">#02</span>
            <h3>Data-Backed Growth</h3>
            <p>Every brand identity, website layout, and marketing funnel is engineered with clear metrics, ROI tracking, and performance optimization.</p>
          </div>

          <div className="philosophy-card">
            <div className="phil-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
            </div>
            <span className="card-chip">#03</span>
            <h3>Unmatched Speed</h3>
            <p>From initial design sprint to full production deployment, we deliver lightning-fast execution without compromising an inch of visual quality.</p>
          </div>
        </div>
      </section>

      {/* SLEEK INTERACTIVE TIMELINE SECTION */}
      <section className="timeline-section-sleek">
        <div className="timeline-inner">
          <div className="section-header-center">
            <div className="eyebrow light"><span className="dot"></span>Our Growth Trajectory</div>
            <h2 className="section-title light">The Journey of We Brand.</h2>
          </div>

          <div className="timeline-nav-tabs">
            {Object.keys(timelineData).map((year) => (
              <button
                key={year}
                className={`t-nav-btn ${activeTimeline === year ? "active" : ""}`}
                onClick={() => setActiveTimeline(year)}
              >
                {year}
              </button>
            ))}
          </div>

          <div className="timeline-display-card">
            <div className="td-header">
              <span className="td-chip">{currentTimeline.chip}</span>
              <span className="td-year-tag">{activeTimeline}</span>
            </div>
            <h3>{currentTimeline.title}</h3>
            <p>{currentTimeline.desc}</p>
            <div className="td-stat-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              <span>{currentTimeline.stats}</span>
            </div>
          </div>
        </div>
      </section>

      {/* CREATIVE MINDS / TEAM */}
      <section className="team-section">
        <div className="section-header-center">
          <div className="eyebrow dark"><span className="dot"></span>Creative Minds</div>
          <h2 className="section-title">The Masterminds Behind We Brand.</h2>
        </div>

        <div className="team-grid">
          <div className="team-card">
            <div className="team-img-wrap">
              <img src="/about/team_founder.png" alt="Abinash M" />
              <div className="team-role-tag">Founder & Creative Director</div>
            </div>
            <div className="team-info">
              <h3>Abinash M</h3>
              <p>Visionary design strategist leading brand transformations and high-impact digital experiences.</p>
            </div>
          </div>

          <div className="team-card">
            <div className="team-img-wrap">
              <img src="/about/team_designer.png" alt="Sowmiya R" />
              <div className="team-role-tag">Lead UX & Product Designer</div>
            </div>
            <div className="team-info">
              <h3>Sowmiya R</h3>
              <p>Master of intuitive user interfaces, design systems, and human-centric interaction design.</p>
            </div>
          </div>

          <div className="team-card">
            <div className="team-img-wrap">
              <img src="/about/hero_studio.png" alt="Karthik Raja" />
              <div className="team-role-tag">Head of Web Engineering</div>
            </div>
            <div className="team-info">
              <h3>Karthik Raja</h3>
              <p>Full-stack architect specializing in ultra-fast Next.js apps, animation engines, and cloud solutions.</p>
            </div>
          </div>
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
              <h3>Ready to transform your brand into a digital powerhouse?</h3>
              <p>Connect with our creative strategists today and let's craft something unforgettable.</p>
            </div>
          </div>
          <div className="inc-right">
            <a href="/contact-us" className="inc-btn">Get In Touch</a>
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
