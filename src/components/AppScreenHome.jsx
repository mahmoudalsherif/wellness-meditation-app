// components/AppScreenHome.jsx
// Simulates the app's home screen inside the phone mockup

export default function AppScreenHome() {
  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-sage-50 to-cream px-4 pt-2 pb-4">

      {/* Top bar */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-[10px] text-sage-500 font-body">Good morning</p>
          <p className="text-sm font-display font-medium text-sage-900">Sarah ✦</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-sage-200 overflow-hidden flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
               stroke="#476547" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
      </div>

      {/* Mood card */}
      <div className="rounded-2xl p-3.5 mb-3"
           style={{ background: "linear-gradient(135deg, #476547 0%, #3a523a 100%)" }}>
        <p className="text-[9px] text-sage-200 mb-1 font-body">Today's focus</p>
        <p className="text-white text-xs font-display font-medium leading-tight mb-2">
          Breath & Release<br/>
          <span className="text-sage-300 text-[9px] font-body font-normal">10 min · Guided</span>
        </p>
        <div className="flex items-center gap-1.5">
          <div className="flex-1 h-1 rounded-full bg-sage-600 overflow-hidden">
            <div className="h-full w-2/3 bg-white/70 rounded-full" />
          </div>
          <span className="text-[8px] text-sage-300 font-body">6 / 10 min</span>
        </div>
      </div>

      {/* Quick sessions */}
      <p className="text-[9px] text-sage-500 font-body font-medium uppercase tracking-wider mb-2">
        Quick sessions
      </p>
      <div className="grid grid-cols-2 gap-2 mb-3">
        {[
          { label: "Calm Breath",  dur: "5 min",  color: "bg-mist-100"  },
          { label: "Body Scan",    dur: "8 min",  color: "bg-sage-100"  },
          { label: "Sleep Wind",   dur: "12 min", color: "bg-stone-100" },
          { label: "Morning Set",  dur: "7 min",  color: "bg-parchment" },
        ].map((s) => (
          <div key={s.label} className={`${s.color} rounded-xl p-2.5`}>
            <p className="text-[9px] font-body font-medium text-sage-800">{s.label}</p>
            <p className="text-[8px] text-sage-500 font-body">{s.dur}</p>
          </div>
        ))}
      </div>

      {/* Streak */}
      <div className="mt-auto flex items-center gap-2 rounded-xl bg-sage-100 px-3 py-2">
        <span className="text-base">🌿</span>
        <div>
          <p className="text-[9px] font-body font-medium text-sage-800">7-day streak</p>
          <div className="flex gap-0.5 mt-0.5">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className={`w-3 h-1.5 rounded-full
                ${i < 5 ? "bg-sage-500" : "bg-sage-200"}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
