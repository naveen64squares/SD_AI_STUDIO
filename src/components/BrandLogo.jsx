export default function BrandLogo({ compact = false }) {
  return (
    <a
      href="#top"
      className="group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-lg"
      aria-label="SD AI Studio home"
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 p-[1.5px] shadow-[0_0_24px_-4px_rgba(99,102,241,0.65)] transition-transform duration-300 group-hover:scale-105">
        <span className="flex h-full w-full items-center justify-center rounded-[10.5px] bg-[#060b18]">
          <svg
            viewBox="0 0 32 32"
            className="h-5 w-5"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M16 3L27 9.5V22.5L16 29L5 22.5V9.5L16 3Z"
              stroke="url(#logoGrad)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M16 3V16M16 16L27 9.5M16 16L5 9.5M16 16V29"
              stroke="url(#logoGrad)"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
            <circle cx="16" cy="16" r="2.8" fill="#22d3ee" />
            <defs>
              <linearGradient id="logoGrad" x1="5" y1="3" x2="27" y2="29" gradientUnits="userSpaceOnUse">
                <stop stopColor="#818cf8" />
                <stop offset="0.5" stopColor="#a78bfa" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="whitespace-nowrap font-display text-[17px] font-extrabold tracking-tight text-white">
            SD <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">AI</span> Studio
          </span>
        </span>
      )}
    </a>
  );
}
