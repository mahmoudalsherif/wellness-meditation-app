// sections/FeaturesSection.jsx

import { useInView }   from "../hooks/useInView";
import SectionLabel    from "../components/SectionLabel";

const FEATURES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    ),
    title:  "Daily Check-ins",
    desc:   "Start each day with a gentle mood check-in that helps you understand your emotional patterns over time.",
    accent: "bg-sage-100 text-sage-600",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8Z"/>
        <line x1="6" y1="1" x2="6" y2="4"/>
        <line x1="10" y1="1" x2="10" y2="4"/>
        <line x1="14" y1="1" x2="14" y2="4"/>
      </svg>
    ),
    title:  "Guided Meditations",
    desc:   "200+ sessions led by certified mindfulness teachers — from 3-minute resets to deep 45-minute journeys.",
    accent: "bg-mist-100 text-mist-600",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title:  "Breathing Exercises",
    desc:   "Science-backed breathing techniques: box breathing, 4-7-8, and physiological sighs at your fingertips.",
    accent: "bg-sage-100 text-sage-600",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title:  "Sleep Stories",
    desc:   "Drift into deep, restorative sleep with our curated library of calming narratives and soundscapes.",
    accent: "bg-mist-100 text-mist-600",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6"  y1="20" x2="6"  y2="14"/>
      </svg>
    ),
    title:  "Mood Analytics",
    desc:   "Visualise your emotional landscape with beautiful charts that reveal what lifts — and what weighs on — your spirit.",
    accent: "bg-sage-100 text-sage-600",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title:  "Community Circles",
    desc:   "Join small, private support groups where you can share openly and grow alongside people on a similar path.",
    accent: "bg-mist-100 text-mist-600",
  },
];

export default function FeaturesSection() {
  const { ref, inView } = useInView({ threshold: 0.08 });

  return (
    <section id="features" className="py-24 bg-parchment relative overflow-hidden">

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #a8bfa8 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="section-wrap relative" ref={ref}>

        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700
            ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <SectionLabel className="mb-4">Everything you need</SectionLabel>
          <h2 className="font-display text-5xl sm:text-6xl text-sage-900 mt-4 mb-4">
            A toolkit for <em className="not-italic text-sage-500">stillness</em>
          </h2>
          <p className="font-body text-sage-500 text-lg max-w-xl mx-auto leading-relaxed">
            Six thoughtfully designed features that work together to support your
            mental wellbeing — every single day.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className={`glass-card p-7 transition-all duration-700
                ${inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 80 + 200}ms` }}
            >
              <div className={`icon-wrap ${f.accent} mb-4`}>
                {f.icon}
              </div>
              <h3 className="font-display text-xl text-sage-900 mb-2">{f.title}</h3>
              <p className="font-body text-sm text-sage-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
