// components/PhoneMockup.jsx
// Renders a clean phone frame with a content slot

export default function PhoneMockup({ children, className = "", tilt = false }) {
  return (
    <div
      className={`relative mx-auto ${className}
        ${tilt ? "-rotate-3 hover:rotate-0 transition-transform duration-500" : ""}`}
      style={{ width: "clamp(220px, 30vw, 300px)" }}
    >
      {/* Phone body */}
      <div
        className="relative rounded-[2.8rem] bg-sage-900 p-3"
        style={{
          boxShadow:
            "0 30px 80px -10px rgba(40,50,40,0.38), inset 0 1px 0 rgba(255,255,255,0.12)",
        }}
      >
        {/* Side buttons */}
        <div className="absolute -left-1 top-20 w-1 h-10 bg-sage-700 rounded-l-md" />
        <div className="absolute -left-1 top-36 w-1 h-7  bg-sage-700 rounded-l-md" />
        <div className="absolute -right-1 top-28 w-1 h-12 bg-sage-700 rounded-r-md" />

        {/* Screen */}
        <div className="relative rounded-[2.2rem] overflow-hidden bg-sage-50"
             style={{ aspectRatio: "9/19" }}>

          {/* Notch / Dynamic Island */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10
                          w-24 h-6 bg-sage-900 rounded-full" />

          {/* Screen content */}
          <div className="absolute inset-0 pt-12">
            {children}
          </div>
        </div>
      </div>

      {/* Reflection */}
      <div
        className="absolute inset-x-6 bottom-0 h-8 rounded-full blur-2xl opacity-30"
        style={{ background: "radial-gradient(ellipse, #5c7f5c, transparent)" }}
      />
    </div>
  );
}
