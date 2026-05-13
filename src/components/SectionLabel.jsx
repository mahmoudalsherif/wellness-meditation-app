// components/SectionLabel.jsx

export default function SectionLabel({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full
                  bg-sage-100 text-sage-600 text-xs font-body font-medium
                  tracking-wide uppercase ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-sage-500 animate-pulse-soft" />
      {children}
    </span>
  );
}
