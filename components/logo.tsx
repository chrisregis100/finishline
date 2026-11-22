export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M7 7h14" stroke="#17171F" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M21 7h5" stroke="#FFC53D" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M7 7v18" stroke="#17171F" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M7 16h9" stroke="#17171F" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ href = "/" }: { href?: string }) {
  return (
    <a href={href} className="inline-flex items-center gap-2 rounded-lg" aria-label="FinishLine home">
      <Logo />
      <span className="font-display text-lg font-semibold tracking-tight">FinishLine</span>
    </a>
  );
}
