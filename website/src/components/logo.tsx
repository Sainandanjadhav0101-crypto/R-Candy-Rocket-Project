type LogoProps = {
  className?: string;
};

/** Project mark: a converging–diverging nozzle contour inside a drafting frame. */
export function LogoMark({ className = "h-8 w-8" }: LogoProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="38" height="38" rx="9" fill="#0c1a30" stroke="#2a4469" />
      <path d="M7 12 H15 C19 12 19 18 21 18 C25 18 28 10 34 8" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
      <path d="M7 28 H15 C19 28 19 22 21 22 C25 22 28 30 34 32" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
      <path d="M9 20 H31" stroke="#7dd3fc" strokeWidth="1.2" strokeDasharray="2 2.5" />
      <path d="M28 17.5 L32 20 L28 22.5" fill="none" stroke="#7dd3fc" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GitHubIcon({ className = "h-4 w-4" }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="currentColor">
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}
