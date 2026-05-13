// components/AppScreenMood.jsx
// Mood-check-in screen for the second phone mockup

const MOODS = [
  { emoji: "😌", label: "Calm"    },
  { emoji: "😊", label: "Happy"   },
  { emoji: "😐", label: "Neutral" },
  { emoji: "😔", label: "Low"     },
  { emoji: "😰", label: "Anxious" },
];

export default function AppScreenMood() {
  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-parchment to-cream px-4 pt-2 pb-4">

      {/* Header */}
      <p className="text-[10px] text-sage-500 font-body mb-0.5">Check-in</p>
      <h3 className="font-display text-sm font-medium text-sage-900 mb-4">
        How are you feeling?
      </h3>

      {/* Mood grid */}
      <div className="flex justify-between mb-5">
        {MOODS.map((m, i) => (
          <div
            key={m.label}
            className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition-all
              ${i === 0
                ? "bg-sage-200 scale-110"
                : "bg-white/60"}`}
          >
            <span className="text-base">{m.emoji}</span>
            <span className="text-[7px] font-body text-sage-600">{m.label}</span>
          </div>
        ))}
      </div>

      {/* Journal prompt */}
      <div className="rounded-xl bg-white/70 p-3 mb-3 border border-sage-100">
        <p className="text-[9px] text-sage-500 font-body mb-1">One thing on your mind…</p>
        <div className="flex flex-col gap-1">
          <div className="h-px w-full bg-sage-100 rounded-full" />
          <div className="h-px w-3/4 bg-sage-100 rounded-full" />
          <div className="h-px w-1/2 bg-sage-100 rounded-full" />
        </div>
      </div>

      {/* Weekly mood chart */}
      <p className="text-[9px] text-sage-500 font-body font-medium uppercase tracking-wider mb-2">
        This week
      </p>
      <div className="flex items-end gap-1.5 h-12 mb-3">
        {[65, 80, 55, 90, 70, 85, 100].map((h, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
            <div
              className="w-full rounded-t-sm"
              style={{
                height: `${h}%`,
                background: i === 6
                  ? "linear-gradient(to top, #476547, #7d9e7d)"
                  : "#ccdacc",
              }}
            />
            <span className="text-[7px] font-body text-sage-400">
              {["M","T","W","T","F","S","S"][i]}
            </span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <button className="mt-auto w-full py-2.5 rounded-2xl bg-sage-600 text-white
                         text-[10px] font-body font-medium transition-all duration-300
                         hover:bg-sage-700 active:scale-95">
        Save & Continue
      </button>
    </div>
  );
}
