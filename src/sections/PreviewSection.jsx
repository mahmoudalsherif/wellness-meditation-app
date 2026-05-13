// sections/PreviewSection.jsx

import { useState }     from "react";
import { useInView }    from "../hooks/useInView";
import PhoneMockup      from "../components/PhoneMockup";
import AppScreenHome    from "../components/AppScreenHome";
import AppScreenMood    from "../components/AppScreenMood";
import SectionLabel     from "../components/SectionLabel";

const TABS = [
  {
    id:    "home",
    label: "Home",
    title: "Your daily sanctuary",
    desc:  "Open the app to a calm, personalised dashboard. Your recommended session, streak, and today's intention — all at a glance.",
    points: [
      "Personalised session recommendations",
      "7-day streak tracker to build habit",
      "Ambient sound controls",
    ],
  },
  {
    id:    "mood",
    label: "Mood",
    title: "Understand your emotions",
    desc:  "A gentle daily check-in that builds a rich picture of your emotional health over weeks and months.",
    points: [
      "5-second mood logging",
      "Weekly visualisation charts",
      "Journal prompts to go deeper",
    ],
  },
];

export default function PreviewSection() {
  const [active, setActive] = useState("home");
  const { ref, inView } = useInView({ threshold: 0.1 });

  const tab = TABS.find((t) => t.id === active);

  return (
    <section
      id="preview"
      className="py-24 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #fdf9f4 0%, #f4f7f4 60%, #fdf9f4 100%)",
      }}
      ref={ref}
    >
      <div className="section-wrap">

        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700
            ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <SectionLabel className="mb-4">App Preview</SectionLabel>
          <h2 className="font-display text-5xl sm:text-6xl text-sage-900 mt-4 mb-4">
            See it in <em className="not-italic text-sage-500">action</em>
          </h2>
          <p className="font-body text-sage-500 text-lg max-w-lg mx-auto">
            Explore the screens that thousands of users open every morning to begin their day.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Phone showcase */}
          <div
            className={`flex justify-center lg:justify-start relative transition-all duration-700
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
            style={{ transitionDelay: "200ms" }}
          >
            {/* Back phone (slightly behind) */}
            <div className="absolute top-6 left-[calc(50%-60px)] lg:left-16 opacity-40 scale-90 z-0
                            hidden sm:block">
              <PhoneMockup tilt>
                <AppScreenMood />
              </PhoneMockup>
            </div>

            {/* Front phone */}
            <div className="relative z-10">
              <PhoneMockup className="animate-float-slow">
                {active === "home" ? <AppScreenHome /> : <AppScreenMood />}
              </PhoneMockup>
            </div>
          </div>

          {/* Copy + tabs */}
          <div
            className={`transition-all duration-700
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
            style={{ transitionDelay: "350ms" }}
          >
            {/* Tab switcher */}
            <div className="flex gap-2 mb-8 bg-sage-100 p-1 rounded-full w-fit">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActive(t.id)}
                  className={`px-5 py-2 rounded-full font-body text-sm font-medium
                              transition-all duration-300
                    ${active === t.id
                      ? "bg-white text-sage-800 shadow-soft"
                      : "text-sage-500 hover:text-sage-700"}`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <div key={active} className="animate-fade-in">
              <h3 className="font-display text-4xl text-sage-900 mb-4">{tab.title}</h3>
              <p className="font-body text-sage-500 leading-relaxed mb-7">{tab.desc}</p>

              <ul className="flex flex-col gap-3">
                {tab.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-sage-200 flex items-center
                                     justify-center flex-shrink-0 mt-0.5">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
                           stroke="#476547" strokeWidth="3" strokeLinecap="round"
                           strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                    <span className="font-body text-sm text-sage-700">{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <a href="#download" className="btn-primary">
                  Try it free — no credit card
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
