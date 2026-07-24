"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import AnimatedStats from "@/components/AnimatedStats";

import heroImg1 from "@/assets/Hero-sec-images/image-1.jpeg";
import heroImg2 from "@/assets/Hero-sec-images/image-2.jpeg";
import heroImg3 from "@/assets/Hero-sec-images/image-3.jpeg";
import heroImg4 from "@/assets/Hero-sec-images/image-4.jpeg";
import heroImg5 from "@/assets/Hero-sec-images/image-5.jpeg";
import heroImg6 from "@/assets/Hero-sec-images/image-6.jpeg";

const waveIcons = [
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" /></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" /><line x1="16" y1="8" x2="2" y2="22" /><line x1="17.5" y1="15" x2="9" y2="6.5" /></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
];

export default function Page() {
  useEffect(() => {
    // Basic setup variables
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Font scaling
    const FONT_BASE = 16, BASE_W = 1920, COEF = 0.6666;
    function scaleFont() {
      const reduction = ((BASE_W - innerWidth) / BASE_W) * 100 * COEF;
      const size = FONT_BASE - (FONT_BASE * reduction) / 100;
      if (size > FONT_BASE) document.documentElement.style.fontSize = size + "px";
      else document.documentElement.style.removeProperty("font-size");
    }
    scaleFont();
    window.addEventListener("resize", scaleFont);

    // Lenis scroll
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

    // Spring engine
    class Spring {
      tension: number; friction: number; value: number; velocity: number; target: number; active: boolean;
      apply?: (v: number) => void;

      constructor(tension = 200, friction = 26) {
        this.tension = tension; this.friction = friction;
        this.value = 0; this.velocity = 0; this.target = 0; this.active = false;
      }
      set(t: number) { this.target = t; this.active = true; }
      step(dt: number) {
        const force = -this.tension * (this.value - this.target) - this.friction * this.velocity;
        this.velocity += force * dt;
        this.value += this.velocity * dt;
        if (Math.abs(this.value - this.target) < 0.0008 && Math.abs(this.velocity) < 0.0008) {
          this.value = this.target; this.velocity = 0; this.active = false;
        }
        return this.value;
      }
    }

    const springs: Spring[] = [];
    let lastT: number | null = null;
    let animFrame: number;

    function springLoop(t: number) {
      if (lastT === null) lastT = t;
      const dt = Math.min((t - lastT) / 1000, 0.064);
      lastT = t;
      for (const s of springs) { if (s.active && s.apply) s.apply(s.step(dt)); }
      runParallax();
      runServiceStack();
      animFrame = requestAnimationFrame(springLoop);
    }
    animFrame = requestAnimationFrame(springLoop);

    function progressReveal(el: HTMLElement, { fromY = 0, fromScale = 1, fromOpacity = 0, tension = 200, friction = 26 } = {}) {
      el.style.opacity = fromOpacity.toString();
      el.style.transform = `translateY(${fromY}px) scale(${fromScale})`;
      const sp = new Spring(tension, friction);
      sp.apply = (v) => {
        const y = fromY * (1 - v);
        const scale = fromScale + (1 - fromScale) * v;
        const o = fromOpacity + (1 - fromOpacity) * v;
        el.style.opacity = o.toString();
        el.style.transform = `translateY(${y}px) scale(${scale})`;
      };
      springs.push(sp);
      return sp;
    }

    function inviewOnce(el: HTMLElement, opts: any) {
      const delay = parseFloat(el.dataset.delay || opts.delay || "0");
      const sp = progressReveal(el, opts);
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => { sp.set(1); }, reduceMotion ? 0 : delay);
            io.unobserve(el);
          }
        });
      }, { threshold: 0.15 });
      io.observe(el);
      return sp;
    }

    // Clip-mask helpers
    function wrapClipLines(container: HTMLElement, lines: string[], { stagger = 120, baseDelay = 0, duration = 950, padBottom = "0.14em" } = {}) {
      container.innerHTML = "";
      const inners: HTMLElement[] = [];
      lines.forEach((text, i) => {
        const box = document.createElement("span");
        box.className = "clip-box";
        box.style.paddingBottom = padBottom;
        const inner = document.createElement("span");
        inner.className = "clip-inner";
        inner.textContent = text;
        inner.style.transitionDuration = duration + "ms";
        inner.style.transitionDelay = (baseDelay + i * stagger) + "ms";
        box.appendChild(inner);
        container.appendChild(box);
        inners.push(inner);
      });
      return inners;
    }

    function wrapClipWords(container: HTMLElement, text: string, { stagger = 140, baseDelay = 0, duration = 1100 } = {}) {
      container.innerHTML = "";
      const words = text.split(" ");
      const inners: HTMLElement[] = [];
      words.forEach((w, i) => {
        if (i > 0) container.appendChild(document.createTextNode(" "));
        const box = document.createElement("span");
        box.className = "word-clip";
        const inner = document.createElement("span");
        inner.className = "wi";
        inner.textContent = w;
        inner.style.transitionDuration = duration + "ms";
        inner.style.transitionDelay = (baseDelay + i * stagger) + "ms";
        box.appendChild(inner);
        container.appendChild(box);
        inners.push(inner);
      });
      return inners;
    }

    function wrapFadeWords(container: HTMLElement, text: string, { stagger = 28, baseDelay = 250, duration = 700 } = {}) {
      container.innerHTML = "";
      const words = text.split(" ");
      const spans: HTMLElement[] = [];
      words.forEach((w, i) => {
        if (i > 0) container.appendChild(document.createTextNode(" "));
        const s = document.createElement("span");
        s.className = "fade-word";
        s.textContent = w;
        s.style.transitionDuration = duration + "ms";
        s.style.transitionDelay = (baseDelay + i * stagger) + "ms";
        container.appendChild(s);
        spans.push(s);
      });
      return spans;
    }

    function fire(spans: HTMLElement[]) { requestAnimationFrame(() => requestAnimationFrame(() => spans.forEach(s => s.classList.add("in")))); }

    // Static Texts
    const heroTaglineEl = document.getElementById("hero-tagline");
    let heroTaglineLines: HTMLElement[] = [];
    if (heroTaglineEl) {
      heroTaglineLines = wrapClipLines(heroTaglineEl, ["From branding and website design to digital marketing", "and app development, We Brand Media helps businesses", "in Coimbatore establish a powerful online presence."], { stagger: 110, baseDelay: 350, duration: 900 });
    }

    const heroTitleEl = document.getElementById("hero-title");
    let heroTitleWords: HTMLElement[] = [];
    if (heroTitleEl) {
      heroTitleWords = wrapClipLines(heroTitleEl, ["We Build Brands That", "Drive Real Business Growth"], { stagger: 140, baseDelay: 0, duration: 1100 });
    }

    const pTitle = document.getElementById("programs-title");
    if (pTitle) wrapClipLines(pTitle, ["Complete Digital Solutions", "Under One Roof"], { stagger: 120, duration: 950 });

    const fTitle = document.getElementById("facilities-title");
    if (fTitle) wrapClipLines(fTitle, ["Transforming Ideas", "Into Digital", "Experiences"], { stagger: 120, duration: 950 });

    const pInners = document.querySelectorAll("#programs-title .clip-inner");
    if (pInners.length) fire(Array.from(pInners) as HTMLElement[]);
    const fInners = document.querySelectorAll("#facilities-title .clip-inner");
    if (fInners.length) fire(Array.from(fInners) as HTMLElement[]);

    const fBody = document.getElementById("facilities-body");
    if (fBody) wrapFadeWords(fBody, "Every project reflects our commitment to creativity, innovation, and measurable business results.", { stagger: 28, baseDelay: 250, duration: 700 });

    const sTitle = document.getElementById("stats-title");
    if (sTitle) wrapClipLines(sTitle, ["Why Choose", "We Brand Media"], { stagger: 120, duration: 950 });

    const tTitle = document.getElementById("testimonials-title");
    if (tTitle) wrapClipLines(tTitle, ["Trusted by", "Growing Brands"], { stagger: 120, duration: 950 });

    const ctaTitle = document.getElementById("footer-cta-title");
    if (ctaTitle) wrapClipLines(ctaTitle, ["Ready to", "Grow Your Business?"], { stagger: 120, duration: 950 });

    const modalTitle = document.getElementById("modal-title");
    if (modalTitle) wrapClipLines(modalTitle, ["Get a Free", "Consultation"], { stagger: 90, duration: 800 });

    function ioClipFire(container: HTMLElement | null) {
      if (!container) return;
      const els = Array.from(container.querySelectorAll(".clip-inner, .fade-word")) as HTMLElement[];
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) { fire(els); io.unobserve(container); }
        });
      }, { threshold: 0.2 });
      io.observe(container);
    }

    ioClipFire(document.getElementById("programs-title")?.parentElement || null);
    ioClipFire(document.getElementById("facilities-title")?.parentElement || null);
    ioClipFire(document.getElementById("stats-title")?.parentElement || null);
    ioClipFire(document.getElementById("testimonials-title")?.parentElement || null);
    ioClipFire(document.getElementById("footer-cta-title")?.parentElement || null);

    // Inview reveals
    const pb = document.getElementById("percent-badge");
    if (pb) inviewOnce(pb, { fromScale: 0.9, tension: 220, friction: 22 });

    const bc = document.getElementById("badge-card");
    if (bc) inviewOnce(bc, { fromY: 24, tension: 200, friction: 26 });

    const cf = document.getElementById("coach-figure");
    if (cf) inviewOnce(cf, { fromY: 60, fromScale: 0.92, tension: 170, friction: 26 });

    const fi = document.getElementById("facilities-icon");
    if (fi) inviewOnce(fi, { fromScale: 0.85, tension: 240, friction: 20 });

    const fcb = document.getElementById("footer-cta-btn");
    if (fcb) { fcb.dataset.delay = "150"; inviewOnce(fcb, { fromY: 20, tension: 200, friction: 24 }); }

    const icb = document.getElementById("innovative-contact-box");
    if (icb) inviewOnce(icb, { fromY: 40, tension: 190, friction: 26 });

    const pfb = document.getElementById("pre-footer-box");
    if (pfb) inviewOnce(pfb, { fromY: 40, tension: 190, friction: 26 });

    document.querySelectorAll(".program-row").forEach(el => {
      inviewOnce(el as HTMLElement, { fromY: 26, tension: 190, friction: 26 });
    });
    document.querySelectorAll(".court-tile").forEach(el => {
      inviewOnce(el as HTMLElement, { fromY: 48, tension: 180, friction: 26 });
    });
    document.querySelectorAll(".stat-cell").forEach(el => {
      inviewOnce(el as HTMLElement, { fromY: 30, tension: 180, friction: 24 });
    });
    document.querySelectorAll(".testi-card").forEach(el => {
      inviewOnce(el as HTMLElement, { fromY: 40, tension: 180, friction: 26 });
      const hEl = el as HTMLElement;
      hEl.addEventListener("pointerenter", () => { if (matchMedia("(min-width:769px)").matches) hEl.style.transform = "translateY(-8px)"; });
      hEl.addEventListener("pointerleave", () => { hEl.style.transform = ""; });
    });

    // Loader logic
    const loaderEl = document.getElementById("loader");
    const loaderMark = document.querySelector(".loader-mark");
    const loaderFill = document.querySelector(".loader-fill") as HTMLElement;
    lockScroll();
    requestAnimationFrame(() => {
      loaderMark?.classList.add("in");
      if (loaderFill) loaderFill.style.transform = "scaleX(1)";
    });

    const MIN_VISIBLE_MS = reduceMotion ? 200 : 1400;
    const MAX_VISIBLE_MS = reduceMotion ? 200 : 2600;
    const EXIT_MS = reduceMotion ? 0 : 850;

    let ready = false;
    let loaderExitTimeout: NodeJS.Timeout;

    function onReady() {
      if (ready) return;
      ready = true;
      unlockScroll();
      loaderEl?.classList.add("exit");
      loaderExitTimeout = setTimeout(() => { loaderEl?.remove(); }, EXIT_MS);
      playHeroReveal();
    }

    function startCountdown() { setTimeout(onReady, MIN_VISIBLE_MS); }
    if (document.readyState === "complete") { startCountdown(); }
    else { window.addEventListener("load", startCountdown, { once: true }); }
    setTimeout(onReady, MAX_VISIBLE_MS);

    function playHeroReveal() {
      if (heroTitleWords.length) fire(heroTitleWords);
      if (heroTaglineLines.length) fire(heroTaglineLines);
      const cc = document.getElementById("collection-card");
      if (cc && cc.closest(".collection-slider")) {
        inviewOnce(cc.closest(".collection-slider") as HTMLElement, { fromY: 28, tension: 200, friction: 26, delay: 650 });
      }
      startCollectionAutoplay();
    }

    // Parallax
    function scrollProgress(el: HTMLElement) {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = vh + rect.height;
      return Math.min(1, Math.max(0, (vh - rect.top) / total));
    }

    const heroParallaxEl = document.getElementById("hero-parallax");
    const heroSection = document.getElementById("hero");
    const ghostWords = document.querySelectorAll(".ghost-word");
    const ghostParallaxRanges = [[-3, 3], [3, -3], [-2, 4], [4, -3]];

    function runParallax() {
      if (heroParallaxEl && heroSection) {
        const p = scrollProgress(heroSection);
        heroParallaxEl.style.transform = `translateY(${p * 12}%)`;
      }
      const trustSection = document.getElementById("trust");
      if (trustSection && ghostWords.length) {
        const p = scrollProgress(trustSection);
        ghostWords.forEach((w, i) => {
          const [from, to] = ghostParallaxRanges[i];
          const x = from + (to - from) * p;
          const base = (w as HTMLElement).dataset.baseTransform || "";
          (w as HTMLElement).style.transform = `${base} translateX(${x}%)`;
        });
      }
    }

    // Sticky service stack: cards float up and cover the previous one as the user scrolls
    function runServiceStack() {
      const rows = document.querySelectorAll(".service-row");
      if (!rows.length) return;
      if (!window.matchMedia("(min-width: 768px)").matches) return;
      const topPx = parseFloat(getComputedStyle(rows[0]).top);
      if (!isFinite(topPx)) return;
      const range = Math.max(window.innerHeight * 0.8, 1);
      for (let i = 0; i < rows.length - 1; i++) {
        const next = rows[i + 1] as HTMLElement;
        const dist = next.getBoundingClientRect().top - topPx;
        const depress = Math.min(1, Math.max(0, 1 - dist / range));
        (rows[i] as HTMLElement).style.setProperty("--stack-depress", depress.toFixed(3));
      }
    }

    // Hero Collection Slider
    const collectionSlides = [
      { img: "https://images.unsplash.com/photo-1542744094-24638ea0b4b6?auto=format&fit=crop&q=80&w=200", brand: "Case Study", title: "Brand Identity", cta: "View Project", alt: "Brand strategy meeting" },
      { img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=200", brand: "Web Design", title: "E-Commerce", cta: "View Live Site", alt: "Website wireframes" },
      { img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=200", brand: "Marketing", title: "Social Campaign", cta: "View Metrics", alt: "Social media campaign" },
    ];
    let collIndex = 0;
    const collCardEl = document.getElementById("collection-card");
    const collDotsEl = document.getElementById("collection-dots");

    function renderCollectionCard() {
      const s = collectionSlides[collIndex];
      if (collCardEl) {
        collCardEl.innerHTML = `
          <img src="${s.img}" alt="${s.alt}" loading="lazy" />
          <div class="collection-text">
            <div class="collection-brand">${s.brand}</div>
            <div class="collection-title">${s.title}</div>
            <a href="#portfolio" class="collection-cta">${s.cta} →</a>
          </div>`;
      }
    }

    function renderCollectionDots() {
      if (!collDotsEl) return;
      collDotsEl.innerHTML = "";
      collectionSlides.forEach((_, i) => {
        const b = document.createElement("button");
        b.innerHTML = '<span class="bar"></span>';
        b.setAttribute("aria-current", i === collIndex ? "true" : "false");
        b.addEventListener("click", () => { collIndex = i; crossfadeCollection(); resetAutoplay(); });
        collDotsEl.appendChild(b);
      });
    }

    function crossfadeCollection() {
      const sp = new Spring(210, 24);
      sp.apply = (v) => {
        if (collCardEl) {
          collCardEl.style.opacity = v.toString();
          collCardEl.style.transform = `translateY(${16 * (1 - v)}px) scale(${0.96 + 0.04 * v})`;
        }
      };
      sp.value = 0; sp.target = 0;
      if (collCardEl) collCardEl.style.opacity = "0";
      renderCollectionCard();
      renderCollectionDots();
      springs.push(sp);
      requestAnimationFrame(() => sp.set(1));
    }

    renderCollectionCard();
    renderCollectionDots();
    let collectionTimer: NodeJS.Timeout;
    function startCollectionAutoplay() {
      collectionTimer = setInterval(() => {
        collIndex = (collIndex + 1) % collectionSlides.length;
        crossfadeCollection();
      }, 3800);
    }
    function resetAutoplay() {
      clearInterval(collectionTimer);
      collectionTimer = setInterval(() => {
        collIndex = (collIndex + 1) % collectionSlides.length;
        crossfadeCollection();
      }, 3800);
    }

    // Trust Carousel
    const trustSlides = [
      { headline: ["Impactful", "Creative", "Modern", "Design"], img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600", name: "Coimbatore", role: "Tamil Nadu, India", alt: "Team collaborating" },
      { headline: ["Measurable", "Digital", "Business", "Growth"], img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600", name: "Data Driven", role: "Performance Focus", alt: "Analytics dashboard" },
    ];
    let trustIndex = 0;
    const ghostSlots = document.querySelectorAll(".ghost-word");
    const coachImg = document.getElementById("coach-img") as HTMLImageElement;
    const coachName = document.getElementById("coach-name");
    const coachRole = document.getElementById("coach-role");
    const trustDotsEl = document.getElementById("trust-dots");

    function renderGhostWords() {
      const slide = trustSlides[trustIndex];
      ghostSlots.forEach((slot, i) => {
        slot.innerHTML = "";
        const inner = document.createElement("span");
        inner.className = "clip-inner";
        inner.textContent = slide.headline[i];
        inner.style.transitionDuration = "700ms";
        inner.style.paddingBottom = "0.12em";
        (slot as HTMLElement).style.overflow = "hidden";
        (slot as HTMLElement).style.display = "inline-block";
        slot.appendChild(inner);
        requestAnimationFrame(() => requestAnimationFrame(() => inner.classList.add("in")));
      });
    }

    function renderCoach(fade: boolean) {
      const slide = trustSlides[trustIndex];
      if (!coachImg) return;
      if (fade) {
        const sp = new Spring(260, 26);
        sp.apply = (v) => { coachImg.style.opacity = v.toString(); };
        coachImg.style.opacity = "0";
        springs.push(sp);
        setTimeout(() => {
          coachImg.src = slide.img;
          coachImg.alt = slide.alt;
          if (coachName) coachName.textContent = slide.name;
          if (coachRole) coachRole.textContent = slide.role;
          sp.set(1);
        }, 60);
      } else {
        coachImg.src = slide.img;
        coachImg.alt = slide.alt;
        if (coachName) coachName.textContent = slide.name;
        if (coachRole) coachRole.textContent = slide.role;
      }
    }

    function renderTrustDots() {
      if (!trustDotsEl) return;
      trustDotsEl.innerHTML = "";
      trustSlides.forEach((_, i) => {
        const b = document.createElement("button");
        b.innerHTML = '<span class="bar"></span>';
        b.setAttribute("aria-current", i === trustIndex ? "true" : "false");
        b.addEventListener("click", () => { trustIndex = i; updateTrust(); });
        trustDotsEl.appendChild(b);
      });
    }

    function updateTrust(fade = true) {
      renderGhostWords();
      renderCoach(fade);
      renderTrustDots();
      const coachFig = document.getElementById("coach-figure");
      if (coachFig && fade) coachFig.classList.add("in");
    }

    document.getElementById("trust-prev")?.addEventListener("click", () => {
      trustIndex = (trustIndex - 1 + trustSlides.length) % trustSlides.length;
      updateTrust();
    });
    document.getElementById("trust-next")?.addEventListener("click", () => {
      trustIndex = (trustIndex + 1) % trustSlides.length;
      updateTrust();
    });
    updateTrust(false);

    const trustElem = document.getElementById("about");
    if (trustElem) {
      const trustIO = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            renderGhostWords();
            setTimeout(() => {
              const coachFig = document.getElementById("coach-figure");
              if (coachFig) coachFig.classList.add("in");
            }, 2000);
            trustIO.unobserve(trustElem);
          }
        });
      }, { threshold: 0.2 });
      trustIO.observe(trustElem);
    }

    // Contact Form Logic
    const contactForm = document.getElementById("contact-form") as HTMLFormElement;
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameVal = (document.getElementById("f-name") as HTMLInputElement)?.value.trim();
        const msgVal = (document.getElementById("f-msg") as HTMLInputElement)?.value.trim();

        if (!nameVal || !msgVal) {
          alert("Please fill in your name and message.");
          return;
        }

        const text = `Hi We Brand Media! I'm ${nameVal}.\n\n${msgVal}`;
        const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(text)}`;

        window.open(whatsappUrl, '_blank');
        contactForm.reset();
      });
    }

    // Menu Logic
    const menuEl = document.getElementById("menu");
    const menuLinks = document.querySelectorAll(".menu-nav a");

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

    document.getElementById("burger")?.addEventListener("click", openMenu);
    document.querySelectorAll("[data-close-menu]").forEach(b => b.addEventListener("click", closeMenu));

    document.getElementById("menu-book-btn")?.addEventListener("click", () => {
      closeMenu();
      setTimeout(() => { const target = document.querySelector("#contact"); if (target) lenis.scrollTo(target as HTMLElement); }, 200);
    });

    menuLinks.forEach(a => {
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (href && href.startsWith("/")) {
          closeMenu();
          window.location.href = href;
        } else if (href && href.startsWith("#")) {
          e.preventDefault();
          const target = document.querySelector(href);
          closeMenu();
          setTimeout(() => { if (target) lenis.scrollTo(target as HTMLElement); }, 200);
        }
      });
    });

    document.querySelectorAll(".hdr-left a").forEach(a => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const href = a.getAttribute("href");
        const target = href ? document.querySelector(href) : null;
        if (target) lenis.scrollTo(target as HTMLElement);
      });
    });

    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (menuEl?.classList.contains("open")) closeMenu();
      }
    };
    window.addEventListener("keydown", handleKeydown);

    // FAQ Accordion Logic using Event Delegation
    const handleFaqClick = (e: Event) => {
      const target = e.target as HTMLElement;
      const btn = target.closest(".faq-question");
      if (btn) {
        const item = btn.closest(".faq-item");
        if (item) {
          const isActive = item.classList.contains("active");
          document.querySelectorAll(".faq-item").forEach(faq => faq.classList.remove("active"));
          if (!isActive) item.classList.add("active");
        }
      }
    };
    document.addEventListener("click", handleFaqClick);

    // Expertise Tabs Logic using Event Delegation
    const handleExpertiseClick = (e: Event) => {
      const target = e.target as HTMLElement;
      const btn = target.closest(".expertise-tab");
      if (btn) {
        const tabId = btn.getAttribute("data-tab");
        if (tabId) {
          // Update buttons
          document.querySelectorAll(".expertise-tab").forEach(t => t.classList.remove("active"));
          btn.classList.add("active");

          // Update images
          document.querySelectorAll(".expertise-img").forEach(img => img.classList.remove("active"));
          const activeImg = document.getElementById(`img-${tabId}`);
          if (activeImg) activeImg.classList.add("active");
        }
      }
    };
    document.addEventListener("click", handleExpertiseClick);

    // Coach figure click zoom animation
    const handleCoachClick = () => {
      const fig = document.getElementById("coach-figure");
      if (fig) {
        fig.classList.add("click-zoom");
        setTimeout(() => fig.classList.remove("click-zoom"), 300);
      }
    };
    const coachFigElem = document.getElementById("coach-figure");
    if (coachFigElem) coachFigElem.addEventListener("click", handleCoachClick);

    // Wave Animation Loop
    let waveAnimFrame: number;
    const waveTrack = document.getElementById("wave-track");
    if (waveTrack) {
      const waveIconsNode = waveTrack.querySelectorAll(".wave-icon");
      const updateWave = () => {
        const centerX = window.innerWidth / 2;
        const maxAmplitude = 120;
        const waveWidth = Math.max(window.innerWidth, 1000);
        waveIconsNode.forEach((icon: any) => {
          const rect = icon.getBoundingClientRect();
          const iconCenterX = rect.left + rect.width / 2;
          let norm = (iconCenterX - centerX) / (waveWidth / 1.5);
          if (norm > 1) norm = 1;
          if (norm < -1) norm = -1;
          const y = -(norm * norm) * maxAmplitude;
          icon.style.transform = `translateY(${y}px)`;
        });
        waveAnimFrame = requestAnimationFrame(updateWave);
      };
      updateWave();
    }

    // Custom Cursor tracking logic
    const cursorDot = document.getElementById("custom-cursor");
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorDot) {
        cursorDot.style.left = `${e.clientX}px`;
        cursorDot.style.top = `${e.clientY}px`;
      }
    };
    const handleMouseOverInteractive = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, input, .hero-img-card")) {
        cursorDot?.classList.add("hovering");
      } else {
        cursorDot?.classList.remove("hovering");
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOverInteractive);

    // Hero Sticky Scroll & 6 Image Animation Logic
    const heroStickyTrack = document.getElementById("hero-sticky-track");
    const imgCards = [
      document.getElementById("hero-img-1"),
      document.getElementById("hero-img-2"),
      document.getElementById("hero-img-3"),
      document.getElementById("hero-img-4"),
      document.getElementById("hero-img-5"),
      document.getElementById("hero-img-6"),
      document.getElementById("hero-img-7"),
      document.getElementById("hero-img-8"),
    ];

    const siteHeaderEl = document.querySelector(".site-header") as HTMLElement;

    function runHeroImageAnimation() {
      if (!heroStickyTrack) return;
      
      // Disable animation on mobile
      if (window.innerWidth < 768) {
        imgCards.forEach(img => { if (img) img.style.display = "none"; });
        if (siteHeaderEl) {
          siteHeaderEl.style.transform = "translateY(0)";
          siteHeaderEl.style.opacity = "1";
        }
        return;
      } else {
        imgCards.forEach(img => { if (img) img.style.display = "block"; });
      }

      const rect = heroStickyTrack.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const rawP = -rect.top / totalScrollable;
      const p = Math.min(1, Math.max(0, rawP));

      // Header smoothly moves upwards
      if (siteHeaderEl) {
        const headerP = Math.min(1, p / 0.15);
        siteHeaderEl.style.transform = `translateY(-${headerP * 120}%)`;
        siteHeaderEl.style.opacity = (1 - headerP).toString();
      }

      // Set 1 (Starts in view, moves up)
      if (imgCards[0]) {
        const p1 = Math.min(1, Math.max(0, p / 0.35));
        const y = 18 - p1 * 100; 
        const opacity = 1 - Math.max(0, (p1 - 0.8) * 5);
        imgCards[0].style.transform = `translate3d(8vw, ${y}vh, 0) rotate(-12deg) scale(1)`;
        imgCards[0].style.opacity = opacity.toString();
      }
      if (imgCards[1]) {
        const p1 = Math.min(1, Math.max(0, p / 0.35));
        const y = 28 - p1 * 100;
        const opacity = 1 - Math.max(0, (p1 - 0.8) * 5);
        imgCards[1].style.transform = `translate3d(72vw, ${y}vh, 0) rotate(14deg) scale(1)`;
        imgCards[1].style.opacity = opacity.toString();
      }

      // Center Blur 1
      if (imgCards[6]) {
        const pC1 = Math.min(1, Math.max(0, (p - 0.15) / 0.35));
        const y = 60 - pC1 * 70; 
        const opacity = pC1 > 0 ? (1 - Math.max(0, (pC1 - 0.8) * 5)) * Math.min(1, pC1 * 3) : 0;
        imgCards[6].style.transform = `translate3d(40vw, ${y}vh, 0) rotate(-5deg) scale(1.2)`;
        imgCards[6].style.opacity = (opacity * 0.6).toString();
        imgCards[6].style.filter = "blur(20px)";
      }

      // Set 2 (Moves from bottom to top)
      if (imgCards[2]) {
        const p2 = Math.min(1, Math.max(0, (p - 0.25) / 0.4));
        const y = 100 - p2 * 150; 
        const rot = -6 + p2 * 4;
        const opacity = p2 > 0 ? (1 - Math.max(0, (p2 - 0.8) * 5)) * Math.min(1, p2 * 3) : 0;
        imgCards[2].style.transform = `translate3d(12vw, ${y}vh, 0) rotate(${rot}deg) scale(1)`;
        imgCards[2].style.opacity = opacity.toString();
      }
      if (imgCards[3]) {
        const p2 = Math.min(1, Math.max(0, (p - 0.25) / 0.4));
        const y = 110 - p2 * 160; 
        const rot = 8 - p2 * 6;
        const opacity = p2 > 0 ? (1 - Math.max(0, (p2 - 0.8) * 5)) * Math.min(1, p2 * 3) : 0;
        imgCards[3].style.transform = `translate3d(70vw, ${y}vh, 0) rotate(${rot}deg) scale(1)`;
        imgCards[3].style.opacity = opacity.toString();
      }

      // Center Blur 2
      if (imgCards[7]) {
        const pC2 = Math.min(1, Math.max(0, (p - 0.45) / 0.35));
        const y = 70 - pC2 * 80; 
        const opacity = pC2 > 0 ? (1 - Math.max(0, (pC2 - 0.8) * 5)) * Math.min(1, pC2 * 3) : 0;
        imgCards[7].style.transform = `translate3d(45vw, ${y}vh, 0) rotate(8deg) scale(1.3)`;
        imgCards[7].style.opacity = (opacity * 0.6).toString();
        imgCards[7].style.filter = "blur(20px)";
      }

      // Set 3 (Moves from bottom to top)
      if (imgCards[4]) {
        const p3 = Math.min(1, Math.max(0, (p - 0.55) / 0.4));
        const y = 100 - p3 * 150; 
        const rot = -10 + p3 * 8;
        const opacity = p3 > 0 ? (1 - Math.max(0, (p3 - 0.8) * 5)) * Math.min(1, p3 * 3) : 0;
        imgCards[4].style.transform = `translate3d(15vw, ${y}vh, 0) rotate(${rot}deg) scale(1)`;
        imgCards[4].style.opacity = opacity.toString();
      }
      if (imgCards[5]) {
        const p3 = Math.min(1, Math.max(0, (p - 0.55) / 0.4));
        const y = 105 - p3 * 140; 
        const rot = 12 - p3 * 5;
        const opacity = p3 > 0 ? (1 - Math.max(0, (p3 - 0.8) * 5)) * Math.min(1, p3 * 3) : 0;
        imgCards[5].style.transform = `translate3d(68vw, ${y}vh, 0) rotate(${rot}deg) scale(1)`;
        imgCards[5].style.opacity = opacity.toString();
      }
    }

    // Initial position call & scroll binding via lenis/raf
    runHeroImageAnimation();
    lenis.on("scroll", runHeroImageAnimation);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOverInteractive);
      if (waveAnimFrame) cancelAnimationFrame(waveAnimFrame);
      if (coachFigElem) coachFigElem.removeEventListener("click", handleCoachClick);
      document.removeEventListener("click", handleFaqClick);
      document.removeEventListener("click", handleExpertiseClick);
      window.removeEventListener("keydown", handleKeydown);
      cancelAnimationFrame(animFrame);
      clearInterval(collectionTimer);
      clearTimeout(loaderExitTimeout);
      window.removeEventListener("resize", scaleFont);
      lenis.destroy();
    };

  }, []);

  return (
    <>
      {/* CUSTOM BLUE DOT CURSOR */}
      <div className="custom-cursor" id="custom-cursor"></div>

      {/* LOADER */}
      <div id="loader">
        <div className="loader-mark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="12" cy="12" r="9" /><path d="M4.8 5.6A9 9 0 0 0 4.8 18.4" /><path d="M19.2 5.6a9 9 0 0 1 0 12.8" />
          </svg>
          <span>We Brand</span>
        </div>
        <div className="loader-track"><div className="loader-fill"></div></div>
      </div>

      <main>
        {/* STICKY HERO SECTION WRAPPER */}
        <div className="hero-sticky-container" id="hero-sticky-track">
          <section className="hero" id="hero">
            <div className="hero-plate-overlay"></div>

            {/* HEADER */}
            <header className="site-header">
              <div className="hdr-col hdr-left">
                <div className="brand-mark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <circle cx="12" cy="12" r="9" /><path d="M4.8 5.6A9 9 0 0 0 4.8 18.4" /><path d="M19.2 5.6a9 9 0 0 1 0 12.8" />
                  </svg>
                  <span>We Brand</span>
                </div>
              </div>

              <div className="hdr-col hdr-right">
                <a href="/contact-us" className="book-link">Let's Talk</a>
                <button className="burger" id="burger" aria-label="Open menu">
                  <span></span>
                  <span></span>
                </button>
              </div>
            </header>

            {/* FLOATING & ANIMATING IMAGES (3 SETS + 2 BLURRED) */}
            <div className="hero-floating-images">
              {/* Set 1 */}
              <div className="hero-img-card" id="hero-img-1">
                <img src={heroImg1.src} alt="Hero portrait 1" />
              </div>
              <div className="hero-img-card" id="hero-img-2">
                <img src={heroImg2.src} alt="Hero portrait 2" />
              </div>
              {/* Set 2 */}
              <div className="hero-img-card" id="hero-img-3">
                <img src={heroImg3.src} alt="Hero portrait 3" />
              </div>
              <div className="hero-img-card" id="hero-img-4">
                <img src={heroImg4.src} alt="Hero portrait 4" />
              </div>
              {/* Set 3 */}
              <div className="hero-img-card" id="hero-img-5">
                <img src={heroImg5.src} alt="Hero portrait 5" />
              </div>
              <div className="hero-img-card" id="hero-img-6">
                <img src={heroImg6.src} alt="Hero portrait 6" />
              </div>
              
              {/* Center Blurs */}
              <div className="hero-img-card blur-center" id="hero-img-7">
                <img src={heroImg2.src} alt="Center Blur 1" />
              </div>
              <div className="hero-img-card blur-center" id="hero-img-8">
                <img src={heroImg4.src} alt="Center Blur 2" />
              </div>
            </div>

            {/* HERO CENTER CONTENT */}
            <div className="hero-center-wrapper">
              <div className="hero-eyebrow-text">
                Best-in-class local<br />benefits for everyone, everywhere
              </div>
              <h1 className="hero-main-title hover-title-wave" aria-label="Design Agency.">
                <span className="hover-word">
                  {"Design".split("").map((char, i) => (
                    <span key={i} className="hover-char" style={{ "--char-i": i } as React.CSSProperties}>{char}</span>
                  ))}
                </span>
                &nbsp;
                <span className="hover-word">
                  {"Agency.".split("").map((char, i) => (
                    <span key={i} className="hover-char" style={{ "--char-i": i + 6 } as React.CSSProperties}>{char}</span>
                  ))}
                </span>
              </h1>
            </div>

            {/* HERO BOTTOM BAR */}
            <div className="hero-bottom-bar">
              <div className="hero-avatars-group">
                <div className="avatar-stack">
                  <img src={heroImg1.src} alt="User 1" className="avatar-img" />
                  <img src={heroImg2.src} alt="User 2" className="avatar-img" />
                  <img src={heroImg3.src} alt="User 3" className="avatar-img" />
                  <div className="avatar-plus-btn">+</div>
                </div>
                <div className="avatar-info">
                  <span className="avatar-count">2500+</span>
                  <span className="avatar-sub">Engaged and counting</span>
                </div>
              </div>

              <a href="#portfolio" className="explore-projects-btn">
                Explore Our Projects
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </div>
          </section>
        </div>

        {/* ABOUT (TRUST) */}
        <section className="trust" id="about">
          <div className="trust-badges">
            <div className="percent-badge iv" id="percent-badge">
              <div className="num">100%</div>
              <div className="cap">Creative strategies tailored to your brand</div>
            </div>
            <article className="badge-card iv" id="badge-card">
              <div className="badge-chip">#01</div>
              <div>
                <h3>Your Trusted Digital Marketing Agency</h3>
                <p>We Brand Media is a creative branding and digital marketing agency based in Coimbatore, helping startups, local businesses, entrepreneurs, educational institutions, and growing brands build a strong digital presence.</p>
              </div>
            </article>
          </div>

          <div style={{ position: 'relative', marginTop: '5rem', marginBottom: '6rem' }}>
            <h2 className="ghost-heading" id="ghost-heading">
              <div className="ghost-row"><span className="ghost-word" data-slot="0"></span><span className="ghost-word" data-slot="1"></span></div>
              <div className="ghost-row"><span className="ghost-word ink" data-slot="2"></span><span className="ghost-word" data-slot="3"></span></div>
            </h2>

            <div className="coach-wrap">
              <figure className="coach-figure" id="coach-figure">
                <img id="coach-img" src="" alt="" loading="lazy" />
                <figcaption className="coach-caption">
                  <div className="name" id="coach-name"></div>
                  <div className="role" id="coach-role"></div>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="trust-controls">
            <button className="arrow-btn outline prev" id="trust-prev" aria-label="Previous">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
            <div className="dots dark" id="trust-dots"></div>
            <button className="arrow-btn solid" id="trust-next" aria-label="Next">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section className="services-section" id="services">
          <div className="services-container">
            <div className="services-header">
              <div className="eyebrow dark"><span className="dot"></span>Our Services</div>
              <h2 className="services-title" id="programs-title"></h2>
            </div>

            <div className="services-list">
              {[
                { slug: "branding-identity-design", img: "/services/branding_h.png", accent: "#4338ca", tint: "#eef0ff", title: "Branding & Identity Design", desc: "Create a memorable brand with professional logo design, brand identity, packaging design, brand guidelines, and visual communication that reflects your business values." },
                { slug: "website-design-development", img: "/services/webdev_h.png", accent: "#2563c9", tint: "#e8f0ff", title: "Website Design & Development", desc: "Responsive, SEO-friendly business websites, corporate websites, landing pages, portfolio websites, and custom web solutions designed to convert visitors into customers." },
                { slug: "ui-ux-design", img: "/services/uiux_h.png", accent: "#0b6e97", tint: "#e2f4f7", title: "UI/UX Design", desc: "Modern user experiences designed for websites, mobile applications, dashboards, SaaS products, and digital platforms that improve engagement and usability." },
                { slug: "mobile-app-development", img: "/services/mobileapp_h.png", accent: "#7c3aed", tint: "#f3edff", title: "Mobile App Development", desc: "Custom Android and iOS applications built with scalable technologies, delivering seamless performance and intuitive user experiences." },
                { slug: "digital-marketing", img: "/services/digitalmarketing_h.png", accent: "#d97706", tint: "#fff4e2", title: "Digital Marketing", desc: "Comprehensive digital marketing strategies including Meta Ads, Google Ads, lead generation campaigns, content marketing, and online growth solutions for businesses in Coimbatore." },
                { slug: "social-media-marketing", img: "/services/socialmedia_h.png", accent: "#db2777", tint: "#ffe9f2", title: "Social Media Marketing", desc: "Creative social media management, content creation, campaign planning, and performance optimization that help businesses connect with their audience." },
                { slug: "video-production", img: "/services/video_h.png", accent: "#111827", tint: "#eef0f2", title: "Video Production & Creative Content", desc: "Professional reels, commercial advertisements, corporate videos, product videos, motion graphics, and promotional content that captures attention." },
                { slug: "performance-marketing", img: "/services/performance_h.png", accent: "#059669", tint: "#e3f9ef", title: "Performance Marketing", desc: "ROI-focused paid advertising campaigns designed to increase website traffic, generate qualified leads, and improve conversions." },
              ].map((srv, i) => (
                <article
                  key={i}
                  className="service-row"
                  style={{ "--row-accent": srv.accent, "--row-tint": srv.tint, "--row-delay": (i % 4) * 0.45, zIndex: i + 1 } as React.CSSProperties}
                >
                  <div className="service-row-media">
                    <img src={srv.img} alt={srv.title} loading="lazy" />
                  </div>
                  <div className="service-row-content">
                    <span className="service-row-index">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{srv.title}</h3>
                    <p>{srv.desc}</p>
                    <a href={`/services/${srv.slug}`} className="service-row-cta" aria-label={`Explore ${srv.title}`}>
                      <span>Explore</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INNOVATIVE CONTACT (BELOW SERVICES) */}
        <section className="innovative-contact">
          <div className="innovative-contact-box iv" id="innovative-contact-box">
            <div className="inc-left">
              <div className="inc-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" stroke="none" />
                </svg>
              </div>
              <div className="inc-text">
                <h3>We're getting a feeling you like us already!</h3>
                <p>Our doors (and video call links!) are open. Choose the way you'd like to chat, and we'll be there!</p>
              </div>
            </div>
            <div className="inc-right">
              <a href="/contact-us" className="inc-btn">Contact us.</a>
              <a href="/contact-us" className="inc-arrow-btn" aria-label="Contact Us">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="19" x2="19" y2="5"></line><polyline points="9 5 19 5 19 15"></polyline></svg>
              </a>
            </div>
          </div>
        </section>

        {/* WAVE ANIMATION SECTION */}
        <section className="wave-section">
          <div className="wave-container">
            <div className="wave-track" id="wave-track">
              {[...waveIcons, ...waveIcons, ...waveIcons].map((icon, i) => (
                <div key={i} className="wave-icon">{icon}</div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERTISE SECTION */}
        <section className="expertise-section" id="expertise">
          <div className="expertise-header">
            <div className="eyebrow light"><span className="dot"></span>Our Expertise</div>
            <h2 className="expertise-title">
              Assuring seamless <span className="highlight">Digital Marketing & Brand Building</span> solutions
            </h2>
            <p className="expertise-desc">
              With over a decade of experience, we have served 250+ brands across 10+ countries and delivered 350+ projects — consistently helping our clients hit (and exceed) their brand marketing goals.
            </p>
          </div>

          <div className="expertise-container">
            <div className="expertise-tabs">
              <button className="expertise-tab active" data-tab="web">
                <span>Web & Mobile Development</span>
                <div className="tab-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></div>
              </button>
              <button className="expertise-tab" data-tab="brand">
                <span>Branding & Design</span>
                <div className="tab-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></div>
              </button>
              <button className="expertise-tab" data-tab="video">
                <span>Video Content Production</span>
                <div className="tab-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></div>
              </button>
              <button className="expertise-tab" data-tab="social">
                <span>Social Media Marketing</span>
                <div className="tab-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></div>
              </button>
            </div>

            <div className="expertise-visual-wrap">
              <div className="expertise-visual">
                <img src="/expertise.png" alt="Web Development" className="expertise-img active" id="img-web" loading="lazy" />
                <img src="/branding.png" alt="Branding" className="expertise-img" id="img-brand" loading="lazy" />
                <img src="/dashboard.png" alt="Video Content" className="expertise-img" id="img-video" loading="lazy" />
                <img src="/ecommerce.png" alt="Social Media" className="expertise-img" id="img-social" loading="lazy" />
              </div>
              <div className="expertise-visual-text">
                We craft brand identities that speak your story — visually, emotionally, and memorably.
              </div>
            </div>
          </div>
        </section>

        {/* PORTFOLIO (FACILITIES) */}
        <section className="facilities" id="portfolio">
          <div className="facilities-grid">
            <div className="facilities-intro">
              <div className="facilities-icon iv" id="facilities-icon">
                <img src="/dashboard.png" alt="Dashboard design" loading="lazy" />
              </div>
              <h2 id="facilities-title"></h2>
              <p id="facilities-body"></p>
            </div>
            <div className="court-cards">
              <figure className="court-tile iv" id="court-1" data-delay="0">
                <img src="/ecommerce.png" alt="E-Commerce project" loading="lazy" />
                <figcaption className="court-caption clay"><div className="name">E-Commerce Platforms</div><div className="desc">High conversion retail experiences built to scale.</div></figcaption>
              </figure>
              <figure className="court-tile second iv" id="court-2" data-delay="140">
                <img src="/branding.png" alt="Brand Identity project" loading="lazy" />
                <figcaption className="court-caption blue"><div className="name">Brand Identity</div><div className="desc">Memorable visuals that communicate core values.</div></figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US (STATS) */}
        <section className="stats">
          <div className="eyebrow light"><span className="dot"></span>Why choose us</div>
          <h2 id="stats-title"></h2>
          <dl className="stats-grid">
            {[
              { val: "Transparent", lbl: "Communication throughout" },
              { val: "Fast", lbl: "Turnaround time" },
              { val: "Modern", lbl: "Technology standards" },
              { val: "SEO", lbl: "Focused development" },
              { val: "Data", lbl: "Driven campaigns" },
              { val: "Local", lbl: "Market expertise" },
              { val: "Long-Term", lbl: "Growth strategies" },
              { val: "100%", lbl: "Client satisfaction" }
            ].map((stat, i) => (
              <div key={i} className="stat-cell iv" data-delay={i * 60}>
                <dt className="sr-only">{stat.lbl}</dt>
                <dd className="val">{stat.val}</dd>
                <dd className="label">{stat.lbl}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* TESTIMONIALS */}
        <section className="testimonials" id="testimonials">
          <div className="eyebrow dark"><span className="dot"></span>What clients say</div>
          <h2 id="testimonials-title"></h2>
          <ul className="testi-grid">
            <li>
              <article className="testi-card iv" data-delay="0">
                <div>
                  <div className="testi-quote">&ldquo;</div>
                  <blockquote>They completely transformed our brand identity. Our online presence has never been stronger.</blockquote>
                </div>
                <figcaption className="testi-fig"><div className="name">Arun Kumar</div><div className="role">Startup Founder</div></figcaption>
              </article>
            </li>
            <li>
              <article className="testi-card iv" data-delay="120">
                <div>
                  <div className="testi-quote">&ldquo;</div>
                  <blockquote>The website they built us is fast, modern, and actually drives leads to our sales team.</blockquote>
                </div>
                <figcaption className="testi-fig"><div className="name">Meera S.</div><div className="role">Marketing Director</div></figcaption>
              </article>
            </li>
            <li>
              <article className="testi-card iv" data-delay="240">
                <div>
                  <div className="testi-quote">&ldquo;</div>
                  <blockquote>Incredible ROI on our paid campaigns. We Brand Media truly understands the local market in Coimbatore.</blockquote>
                </div>
                <figcaption className="testi-fig"><div className="name">Ramesh V.</div><div className="role">Retail Business Owner</div></figcaption>
              </article>
            </li>
          </ul>
        </section>
        {/* FAQ SECTION */}
        <section className="faq-section" id="faq">
          <div className="eyebrow dark"><span className="dot"></span>Got Questions?</div>
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <div className="faq-accordion">
            <div className="faq-item">
              <button className="faq-question">
                <span>What services does We Brand Media offer?</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              <div className="faq-answer">
                <p>We offer a full suite of digital services including Branding & Identity, Website & App Development, Social Media Management, SEO, and Performance Marketing to help your business grow online.</p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>How long does it take to build a custom website?</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              <div className="faq-answer">
                <p>A standard custom website usually takes 3 to 6 weeks from strategy and design to development and launch. Complex web applications may take longer depending on features and integrations.</p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>Do you work with startups and small businesses?</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              <div className="faq-answer">
                <p>Absolutely! We love helping startups and local businesses in Coimbatore and beyond establish a strong digital footprint. We tailor our strategies to fit your specific goals and budget.</p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>Do you provide ongoing support after launch?</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              <div className="faq-answer">
                <p>Yes, we offer ongoing maintenance, website hosting, and continuous digital marketing campaigns to ensure your brand keeps growing and performing optimally post-launch.</p>
              </div>
            </div>
          </div>
        </section>

        <AnimatedStats />

        {/* PRE-FOOTER CONTACT */}
        <section className="pre-footer-contact">
          <div className="pre-footer-inner iv" id="pre-footer-box">
            <h2>IDEA?<br />STOP THINKING.<br />START GROWING</h2>
            <div className="pre-footer-action">
              <a href="/contact-us" className="pfc-btn">Contact Us</a>
              <a href="/contact-us" className="pfc-arrow" aria-label="Contact Us">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="19" x2="19" y2="5"></line><polyline points="9 5 19 5 19 15"></polyline></svg>
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer>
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
              <a href="#testimonials">Reviews</a>
            </nav>
            <div className="menu-bottom">
              <button className="pill-btn light" id="menu-book-btn">Let's Talk <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
              <nav className="menu-social"><a href="#">Instagram</a><a href="#">LinkedIn</a><a href="#">Facebook</a></nav>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
