// sections/DownloadSection.jsx

import { useInView }  from "../hooks/useInView";
import PhoneMockup    from "../components/PhoneMockup";
import AppScreenHome  from "../components/AppScreenHome";

function StoreBadge({ store, href }) {
  const isApple = store === "apple";

  return (
    <a
      href={href}
      className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-sage-900 text-white
                 transition-all duration-300 hover:bg-sage-800 hover:-translate-y-0.5
                 shadow-medium hover:shadow-deep"
    >
      {isApple ? (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11Z"/>
        </svg>
      ) : (
        <svg width="21" height="21" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="m3 20.5v-17c0-.83 1-.5 1-.5L16 12l-12 8.5s-1 .33-1-.5ZM16 12l3.5-2c.83-.5.83-1.5 0-2L16 6l-3.5 3.5L16 12Zm0 0-3.5 2.5L16 18l3.5-2c.83-.5.83-1.5 0-2L16 12ZM12.5 9.5 3 3l9.5 6.5Zm0 5L3 21l9.5-6.5Z"/>
        </svg>
      )}
      <div className="text-left">
        <p className="text-[9px] text-white/60 font-body leading-none mb-0.5">
          {isApple ? "Download on the" : "Get it on"}
        </p>
        <p className="text-sm font-body font-medium leading-none">
          {isApple ? "App Store" : "Google Play"}
        </p>
      </div>
    </a>
  );
}

const STATS = [
  { num: "50K+",  label: "Active users"   },
  { num: "4.9★",  label: "Average rating" },
  { num: "200+",  label: "Sessions"       },
  { num: "Free",  label: "To get started" },
];

export default function DownloadSection() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section
      id="download"
      className="py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #3a523a 0%, #476547 40%, #526e7e 100%)",
      }}
      ref={ref}
    >
      {/* Decorative circles */}
      <div className="absolute top-[-6rem] right-[-6rem] w-72 h-72 rounded-full
                      bg-white/5 pointer-events-none" />
      <div className="absolute bottom-[-8rem] left-[-8rem] w-96 h-96 rounded-full
                      bg-white/5 pointer-events-none" />
      <div className="absolute top-1/2 right-12 w-40 h-40 rounded-full
                      border border-white/10 pointer-events-none hidden lg:block" />

      <div className="section-wrap relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Copy */}
          <div
            className={`transition-all duration-700
              ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full
                              bg-white/10 text-white/70 text-xs font-body font-medium
                              tracking-wide uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse-soft" />
              Free to download
            </span>

            <h2 className="font-display text-5xl sm:text-6xl text-white mb-6 leading-tight">
              Begin your<br />
              journey <em className="not-italic text-sage-300">today</em>
            </h2>

            <p className="font-body text-white/70 text-lg leading-relaxed mb-10 max-w-md">
              Download Serenity for free and explore all core features. No subscription required
              to start — just open the app and breathe.
            </p>

            {/* Store badges */}
            <div className="flex flex-wrap gap-4 mb-12">
              <StoreBadge store="apple"  href="#" />
              <StoreBadge store="google" href="#" />
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8
                            border-t border-white/10">
              {STATS.map((s, i) => (
                <div
                  key={s.label}
                  className={`transition-all duration-700
                    ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                  style={{ transitionDelay: `${i * 100 + 400}ms` }}
                >
                  <p className="font-display text-3xl text-white mb-1">{s.num}</p>
                  <p className="font-body text-xs text-white/50">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Phone */}
          <div
            className={`flex justify-center lg:justify-end transition-all duration-700
              ${inView ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-16 scale-95"}`}
            style={{ transitionDelay: "250ms" }}
          >
            <div className="relative">
              {/* Glow */}
              <div
                className="absolute inset-0 rounded-[3rem] blur-3xl opacity-30"
                style={{ background: "radial-gradient(circle, #a8bfa8, transparent)" }}
              />
              <PhoneMockup className="relative z-10 animate-float">
                <AppScreenHome />
              </PhoneMockup>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
