export default function Logo({ className = '' }) {
  return (
    <a
      href="#top"
      className={`inline-flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8963C7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFCF8] ${className}`}
      aria-label="GraphPath home"
    >
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <g stroke="#30202F" strokeWidth="1.6" strokeLinecap="round">
          <line x1="8" y1="28" x2="17" y2="14" />
          <line x1="17" y1="14" x2="31" y2="8" />
          <line x1="17" y1="14" x2="28" y2="26" />
          <line x1="8" y1="28" x2="28" y2="26" />
        </g>
        <circle cx="8" cy="28" r="4" fill="#FFFCF8" stroke="#F0A15B" strokeWidth="1.8" />
        <circle cx="17" cy="14" r="4" fill="#FFFCF8" stroke="#8963C7" strokeWidth="1.8" />
        <circle cx="31" cy="8" r="3.5" fill="#FFFCF8" stroke="#8963C7" strokeWidth="1.8" />
        <circle cx="28" cy="26" r="4" fill="#FFFCF8" stroke="#F0A15B" strokeWidth="1.8" />
      </svg>
      <span className="font-display text-[26px] font-medium leading-none tracking-tight text-[#30202F]">
        GraphPath
      </span>
    </a>
  )
}