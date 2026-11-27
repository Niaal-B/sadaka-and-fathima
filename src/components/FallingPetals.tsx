// Soft rose petals drifting down over the card. Values are fixed (not random
// per render) so the layout is stable; motion is pure CSS (see index.css).
const petals = [
{ left: 4, size: 14, delay: 0, duration: 13, drift: 40, spin: 320, tone: 0 },
{ left: 14, size: 10, delay: 5.5, duration: 11, drift: -30, spin: -280, tone: 1 },
{ left: 23, size: 16, delay: 2.2, duration: 15, drift: 50, spin: 360, tone: 2 },
{ left: 32, size: 11, delay: 8.4, duration: 12, drift: -45, spin: 300, tone: 0 },
{ left: 41, size: 13, delay: 3.6, duration: 14, drift: 35, spin: -340, tone: 1 },
{ left: 50, size: 9, delay: 10.2, duration: 10, drift: -25, spin: 260, tone: 2 },
{ left: 58, size: 15, delay: 1.1, duration: 16, drift: 45, spin: -300, tone: 0 },
{ left: 66, size: 11, delay: 6.8, duration: 12.5, drift: -40, spin: 340, tone: 1 },
{ left: 74, size: 13, delay: 4.3, duration: 13.5, drift: 30, spin: -260, tone: 2 },
{ left: 82, size: 10, delay: 9.1, duration: 11.5, drift: -35, spin: 300, tone: 0 },
{ left: 90, size: 14, delay: 0.7, duration: 14.5, drift: 25, spin: -320, tone: 1 },
{ left: 96, size: 9, delay: 7.5, duration: 10.5, drift: -45, spin: 280, tone: 2 },
{ left: 37, size: 8, delay: 12, duration: 12, drift: 30, spin: 240, tone: 3 },
{ left: 70, size: 8, delay: 14, duration: 13, drift: -30, spin: -240, tone: 3 }];


const tones = [
['#f9d7de', '#eaa9b8'], // blush
['#fbe5e8', '#f1bcc6'], // pale pink
['#fff4ef', '#efd2c6'], // ivory/peach
['#f3e2bd', '#d6b46e'] // gold fleck
];

export function FallingPetals() {
  return (
    <div
      aria-hidden="true"
      className="falling-petals pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {petals.map((p, i) =>
      <span
        key={i}
        className="petal"
        style={
        {
          left: `${p.left}%`,
          width: p.size,
          height: p.size * 1.25,
          animationDelay: `${p.delay}s`,
          animationDuration: `${p.duration}s`,
          '--drift': `${p.drift}px`,
          '--spin': `${p.spin}deg`
        } as React.CSSProperties
        }>
          <svg viewBox="0 0 20 25" width="100%" height="100%">
            <defs>
              <radialGradient id={`petal-${i}`} cx="35%" cy="30%" r="80%">
                <stop offset="0%" stopColor={tones[p.tone][0]} />
                <stop offset="100%" stopColor={tones[p.tone][1]} />
              </radialGradient>
            </defs>
            <path
            d="M10 0 C17 5 20 13 15 20 C13 23 11.5 25 10 25 C8.5 25 7 23 5 20 C0 13 3 5 10 0 Z"
            fill={`url(#petal-${i})`}
            opacity="0.9" />
            <path d="M10 3 C9.5 10 9.6 17 10 23" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.7" fill="none" />
          </svg>
        </span>
      )}
    </div>);

}
