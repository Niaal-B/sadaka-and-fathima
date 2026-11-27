import { motion, useReducedMotion } from 'framer-motion';

type Origin = 'top left' | 'top right' | 'bottom left' | 'bottom right' | 'center';

type Props = {
  src: string;
  /** Positioning + sizing classes, e.g. "-top-6 -right-8 w-[46%]" */
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
  /** Static rotation in degrees */
  rotate?: number;
  opacity?: number;
  /** Gentle continuous sway */
  sway?: boolean;
  /** Entrance delay in seconds */
  delay?: number;
  /** Corner the art "grows" from — used as the sway pivot */
  origin?: Origin;
  style?: React.CSSProperties;
  imgClassName?: string;
  imgStyle?: React.CSSProperties;
};

/**
 * Decorative watercolour floral. The source JPGs sit on near-white paper, so we
 * brighten them slightly (paper -> pure white) and multiply-blend onto the card.
 */
export function Floral({
  src,
  className = '',
  flipX = false,
  flipY = false,
  rotate = 0,
  opacity = 1,
  sway = true,
  delay = 0,
  origin = 'center',
  style,
  imgClassName = '',
  imgStyle
}: Props) {
  const reduceMotion = useReducedMotion();
  const flip = `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1}) rotate(${rotate}deg)`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute select-none mix-blend-multiply ${className}`}
      style={{ transform: flip, ...style }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
        className="h-full"
        style={{ transformOrigin: origin }}>
        <motion.img
          src={src}
          alt=""
          draggable={false}
          className={`block h-auto w-full ${imgClassName}`}
          style={{
            filter: 'brightness(1.035) saturate(1.08)',
            transformOrigin: origin,
            ...imgStyle
          }}
          animate={sway && !reduceMotion ? { rotate: [0, 1.6, 0, -1.2, 0] } : undefined}
          transition={{
            duration: 7 + delay * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: delay + 1
          }} />
      </motion.div>
    </div>);

}
