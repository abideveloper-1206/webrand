"use client";

import React, { useEffect, useRef, useState } from "react";

interface StatItem {
  number: number;
  suffix: string;
  label: string;
  subLabel: string;
}

const stats: StatItem[] = [
  { number: 120, suffix: "+", label: "Projects Completed", subLabel: "[ Nice! ]" },
  { number: 16, suffix: "+", label: "Years of Experience", subLabel: "[ Holy Moly! ]" },
  { number: 185, suffix: "%", label: "Growing Agency", subLabel: "[ Ho Ho! ]" }
];

const AnimatedCounter = ({ target, suffix }: { target: number, suffix: string }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000; // 2 seconds
          const incrementTime = 30;
          const steps = duration / incrementTime;
          const increment = target / steps;

          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.ceil(start));
            }
          }, incrementTime);

          // Disconnect after triggering once
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    return () => observer.disconnect();
  }, [target]);

  return <span ref={nodeRef} className="stat-number-value">{count}{suffix}</span>;
};

export default function AnimatedStats() {
  return (
    <section className="animated-stats-section">
      <div className="stats-container">
        {/* Banner Image Background */}
        <div className="stats-banner-container">
          <img 
            src="/images/agency_team_banner.png" 
            alt="Agency Team Collaboration" 
            className="stats-banner-img"
          />
          <div className="stats-banner-overlay"></div>
        </div>

        {/* Floating Stats Box */}
        <div className="stats-floating-box">
          <div className="stats-header">
            <span className="stats-eyebrow">Fun Facts</span>
            <h2>Numbers that Speak Volumes</h2>
            <p>We are a team of passionate and crazy individuals dedicated to bringing your ideas to life. With a keen eye for aesthetics, attention to detail, & a deep understanding of design principles, we strive to deliver exceptional results that exceed your expectations!</p>
          </div>
          
          <div className="stats-list">
            {stats.map((stat, i) => (
              <div className="stat-item" key={i}>
                <div className="stat-value-container">
                  <span className="stat-dot"></span>
                  <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                </div>
                <div className="stat-label-container">
                  {/* <span className="stat-sublabel">{stat.subLabel}</span> */}
                  <span className="stat-label">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
