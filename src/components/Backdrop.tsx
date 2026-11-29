import { motion, useReducedMotion } from 'framer-motion';
import { invitation } from '../data/invitation';

type Props = {
  flipX?: boolean;
  flipY?: boolean;
  /** Where the image is anchored when cropped by object-cover */
  position?: string;
};

/**
 * Full-bleed floral artwork behind a section, with a soft cream glow in the
 * middle so text stays readable, and a very slow "breathing" zoom.
 */
export function Backdrop({ flipX = false, flipY = false, position = 'center' }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})` }}>
        <motion.img
          src={invitation.background}
          alt=""
          draggable={false}
          className="h-full w-full select-none object-cover"
          style={{ objectPosition: position }}
          initial={{ scale: 1.08, opacity: 0 }}
          animate={
          reduceMotion ?
          { scale: 1, opacity: 1 } :
          { scale: [1.02, 1.07, 1.02], opacity: 1 }
          }
          transition={{
            opacity: { duration: 1.2 },
            scale: { duration: 24, repeat: Infinity, ease: 'easeInOut' }
          }} />
      </div>
      {/* readability glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
          'radial-gradient(ellipse 70% 55% at 50% 50%, rgba(251,243,234,0.55) 0%, rgba(251,243,234,0.18) 55%, rgba(251,243,234,0) 80%)'
        }} />
    </div>);

}
