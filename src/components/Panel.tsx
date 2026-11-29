import { motion } from 'framer-motion';

type Props = {
  children: React.ReactNode;
  /** Arch-topped frame (used on the cover) instead of a rounded card */
  arch?: boolean;
  className?: string;
};

/**
 * Frosted cream card with a fine double gold border — the Korean-invitation
 * "framed paper" look.
 */
export function Panel({ children, arch = false, className = '' }: Props) {
  const outer = arch ? 'rounded-t-[999px] rounded-b-[26px]' : 'rounded-[26px]';
  const inner = arch ? 'rounded-t-[999px] rounded-b-[20px]' : 'rounded-[20px]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className={`relative mx-auto w-full max-w-[318px] border border-gold/45 bg-cream/75 shadow-[0_18px_50px_-18px_rgba(74,19,41,0.55)] backdrop-blur-[3px] ${outer} ${className}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[6px] border border-gold/30 ${inner}`} />
      <div className="relative">{children}</div>
    </motion.div>);

}
