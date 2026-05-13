// sections/HeroSection.jsx

import PhoneMockup    from "../components/PhoneMockup";
import AppScreenHome  from "../components/AppScreenHome";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
      style={{
        background: "linear-gradient(160deg, #f4f7f4 0%, #fdf9f4 55%, #eaeff1 100%)",
      }}
    >
      {/* Background blobs */}
      <div
        className="absolute top-[-8rem] right-[-6rem] w-[36rem] h-[36rem] rounded-full opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle, #ccdacc 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-[-6rem] left-[-8rem] w-[28rem] h-[28rem] rounded-full opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #afc2cb 0%, transparent 70%)" }}
      />

      <div className="section-wrap">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left — copy */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full
                            bg-sage-100 text-sage-600 text-xs font-body font-medium
                            tracking-wide uppercase mb-6 animate-fade-in">
              <span className="w-1.5 h-1.5 rounded-full bg-sage-500 animate-pulse-soft" />
              Mental wellness · Mindfulness
            </div>

            <h1
              className="font-display text-5xl sm:text-6xl lg:text-7xl text-sage-900 mb-6
                         animate-fade-up opacity-0"
              style={{ animationDelay: "100ms", animationFillMode: "forwards" }}
            >
              Find your<br />
              <em className="not-italic text-sage-500">inner calm</em>
            </h1>

            <p
              className="font-body text-sage-600 text-lg leading-relaxed mb-8 max-w-md
                         animate-fade-up opacity-0"
              style={{ animationDelay: "220ms", animationFillMode: "forwards" }}
            >
              Guided meditations, mood tracking, and breathing exercises — all in one
              beautiful app designed to bring stillness to your day.
            </p>

            <div
              className="flex flex-wrap gap-3 animate-fade-up opacity-0"
              style={{ animationDelay: "340ms", animationFillMode: "forwards" }}
            >
              <a href="#download" className="btn-primary">
                {/* Apple icon */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11Z"/>
                </svg>
                App Store
              </a>
              <a href="#download" className="btn-ghost">
                {/* Google Play icon */}
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"
                     className="text-sage-600" aria-hidden="true">
                  <path d="m3 20.5v-17c0-.83 1-.5 1-.5L16 12l-12 8.5s-1 .33-1-.5ZM16 12l3.5-2c.83-.5.83-1.5 0-2L16 6l-3.5 3.5L16 12Zm0 0-3.5 2.5L16 18l3.5-2c.83-.5.83-1.5 0-2L16 12ZM12.5 9.5 3 3l9.5 6.5Zm0 5L3 21l9.5-6.5Z"/>
                </svg>
                Google Play
              </a>
            </div>

            {/* Social proof */}
            <div
              className="flex items-center gap-4 mt-8 pt-8 border-t border-sage-200
                         animate-fade-up opacity-0"
              style={{ animationDelay: "460ms", animationFillMode: "forwards" }}
            >
              {/* Avatars */}
              <div className="flex -space-x-2">
                {["#7d9e7d","#85a3b0","#b5a99a","#a8bfa8"].map((c, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-cream flex items-center justify-center"
                    style={{ background: c }}
                  />
                ))}
              </div>
              <div>
                <p className="font-body text-sm font-medium text-sage-800">
                  50,000+ people
                </p>
                <p className="font-body text-xs text-sage-500">found their calm this month</p>
              </div>
            </div>
          </div>

          {/* Right — phone */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Floating ring */}
              <div
                className="absolute inset-[-2rem] rounded-full border border-sage-200/60 animate-breathe"
                style={{ animationDelay: "0s" }}
              />
              <div
                className="absolute inset-[-4rem] rounded-full border border-sage-100/40 animate-breathe"
                style={{ animationDelay: "1s" }}
              />

              <PhoneMockup className="animate-float relative z-10">
                <AppScreenHome />
              </PhoneMockup>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2
                      flex flex-col items-center gap-1.5 animate-bounce">
        <span className="text-[10px] font-body text-sage-400 tracking-widest uppercase">
          Scroll
        </span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
             stroke="#a8bfa8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M5 12l7 7 7-7"/>
        </svg>
      </div>
    </section>
  );
}
