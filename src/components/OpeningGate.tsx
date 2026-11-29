import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { invitation } from '../data/invitation';

type Props = {
  /** Fired the moment the guest taps (start music, reveal content). */
  onOpen: () => void;
};

// Irregular "poured wax" outline, generated once.
const waxPath = (() => {
  const pts: [number, number][] = [];
  const n = 48;
  for (let i = 0; i < n; i++) {
    const t = i / n * Math.PI * 2;
    const r = 92 + 5 * Math.sin(t * 5 + 0.6) + 3 * Math.sin(t * 9 + 2.1) + 1.5 * Math.sin(t * 14);
    pts.push([100 + r * Math.cos(t), 100 + r * Math.sin(t)]);
  }
  const mid = (a: [number, number], b: [number, number]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M ${mid(pts[n - 1], pts[0]).join(' ')}`;
  for (let i = 0; i < n; i++) {
    const m = mid(pts[i], pts[(i + 1) % n]);
    d += ` Q ${pts[i][0].toFixed(2)} ${pts[i][1].toFixed(2)} ${m[0].toFixed(2)} ${m[1].toFixed(2)}`;
  }
  return d + ' Z';
})();

const groomInitial = invitation.groom.trim()[0];
const brideInitial = invitation.bride.trim()[0];

function WaxSeal() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#a33a5f" />
          <stop offset="45%" stopColor="#7a1f42" />
          <stop offset="100%" stopColor="#3e0f22" />
        </radialGradient>
        <radialGradient id="waxInner" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#8a2a4e" />
          <stop offset="100%" stopColor="#5a1631" />
        </radialGradient>
        <linearGradient id="foil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7a4d14" />
          <stop offset="30%" stopColor="#c99a4e" />
          <stop offset="50%" stopColor="#f6e2a8" />
          <stop offset="70%" stopColor="#c39548" />
          <stop offset="100%" stopColor="#7a4d14" />
        </linearGradient>
        <radialGradient id="gloss" cx="35%" cy="25%" r="40%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* poured wax body */}
      <path d={waxPath} fill="url(#wax)" />
      {/* pressed stamp well with embossed rim */}
      <circle cx="100" cy="100" r="66" fill="url(#waxInner)" />
      <circle cx="100" cy="101.5" r="66" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="2" />
      <circle cx="100" cy="98.5" r="66" fill="none" stroke="#2a0815" strokeOpacity="0.55" strokeWidth="2" />
      <circle cx="100" cy="100" r="58" fill="none" stroke="url(#foil)" strokeWidth="1" strokeDasharray="1 3.2" strokeLinecap="round" />

      {/* monogram */}
      <g fontFamily='"Great Vibes", cursive' fill="url(#foil)" textAnchor="middle">
        <text x="74" y="112" fontSize="58">{groomInitial}</text>
        <text x="100" y="114" fontSize="24" fontFamily='"Cormorant Garamond", serif' fontStyle="italic">&amp;</text>
        <text x="128" y="112" fontSize="58">{brideInitial}</text>
      </g>
      <text
        x="100"
        y="146"
        textAnchor="middle"
        fontFamily="Montserrat, sans-serif"
        fontSize="8.5"
        letterSpacing="3.5"
        fill="#f3dc9f"
        fillOpacity="0.85">
        OPEN
      </text>

      <path d={waxPath} fill="url(#gloss)" />
    </svg>);

}

export function OpeningGate({ onOpen }: Props) {
  const reduceMotion = useReducedMotion();
  const [opening, setOpening] = React.useState(false);
  const [gone, setGone] = React.useState(false);

  const open = () => {
    if (opening) return;
    setOpening(true);
    onOpen();
  };

  if (gone) return null;

  const doorTransition = { duration: reduceMotion ? 0.4 : 1.6, delay: reduceMotion ? 0 : 0.45, ease: [0.65, 0, 0.35, 1] };
  const door = (side: 'left' | 'right') =>
  <motion.div
    className="absolute inset-y-0 w-1/2 overflow-hidden"
    style={{
      [side]: 0,
      transformOrigin: side === 'left' ? 'left center' : 'right center',
      backfaceVisibility: 'hidden',
      backgroundImage: `url(${invitation.background})`,
      backgroundSize: '200% 100%',
      backgroundPosition: side === 'left' ? 'left center' : 'right center',
      backgroundColor: '#dcc2a6'
    }}
    initial={false}
    animate={
    opening ?
    reduceMotion ?
    { opacity: 0 } :
    { rotateY: side === 'left' ? -108 : 108, opacity: [1, 1, 0.6] } :
    { rotateY: 0, opacity: 1 }
    }
    transition={doorTransition}
    onAnimationComplete={() => side === 'right' && opening && setGone(true)}>
      {/* soft light toward the middle + shading at the seam */}
      <div
      className="absolute inset-0"
      style={{
        background:
        side === 'left' ?
        'linear-gradient(to right, rgba(251,243,234,0) 40%, rgba(251,243,234,0.35) 85%, rgba(74,19,41,0.28) 100%)' :
        'linear-gradient(to left, rgba(251,243,234,0) 40%, rgba(251,243,234,0.35) 85%, rgba(74,19,41,0.28) 100%)'
      }} />
      {/* gold edge along the seam */}
      <div
      className={`absolute inset-y-0 w-px ${side === 'left' ? 'right-0' : 'left-0'}`}
      style={{ background: 'linear-gradient(to bottom, transparent, #d9b56a 15%, #f3dc9f 50%, #d9b56a 85%, transparent)' }} />
      {/* fine inset gold frame */}
      <div
      className={`absolute inset-y-4 border-y border-gold/40 ${
      side === 'left' ? 'left-4 right-0 rounded-l-[18px] border-l' : 'left-0 right-4 rounded-r-[18px] border-r'}`
      } />
    </motion.div>;


  return (
    <div className="absolute inset-0 z-50" style={{ perspective: 1600 }}>
      {door('left')}
      {door('right')}

      <AnimatePresence>
        {!opening &&
        <motion.button
          key="seal"
          type="button"
          onClick={open}
          aria-label="Open invitation"
          className="absolute inset-0 flex flex-col items-center justify-center focus:outline-none"
          exit={{ opacity: 0, transition: { duration: 0.5 } }}>
            <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mb-5 rounded-full bg-cream/70 px-4 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.38em] text-wine shadow-sm backdrop-blur-[2px]">
              You are invited
            </motion.p>

            <motion.div
            className="relative h-[150px] w-[150px]"
            initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 1.25, opacity: 0, rotate: 8, transition: { duration: 0.45 } }}
            transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.15 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            style={{ filter: 'drop-shadow(0 10px 14px rgba(40,8,20,0.45)) drop-shadow(0 2px 3px rgba(40,8,20,0.35))' }}>
              <motion.div
              className="h-full w-full"
              animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}>
                <WaxSeal />
              </motion.div>
              {/* soft pulse ring inviting a tap */}
              {!reduceMotion &&
            <motion.span
              aria-hidden="true"
              className="absolute inset-2 rounded-full border border-goldsoft/70"
              animate={{ scale: [1, 1.35], opacity: [0.7, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }} />
            }
            </motion.div>

            <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            className="mt-6 font-serif text-[15px] italic tracking-[0.06em] text-plum">
              Tap the seal to open
            </motion.p>
          </motion.button>
        }
      </AnimatePresence>
    </div>);

}
