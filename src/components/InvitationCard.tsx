import { motion } from 'framer-motion';
import { invitation } from '../data/invitation';
import { Backdrop } from './Backdrop';
import { Ornament } from './Ornament';
import { Panel } from './Panel';

const rise = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.9 + i * 0.14, ease: [0.22, 1, 0.36, 1] }
  })
};

export function InvitationCard({ revealed = true }: { revealed?: boolean }) {
  return (
    <section
      aria-label="Wedding announcement"
      className="relative flex w-full shrink-0 flex-col overflow-hidden bg-sand"
      style={{ height: '100%' }}>
      <Backdrop />

      <div className="relative z-10 flex flex-1 items-center px-7 pb-[76px] pt-8">
        <Panel arch className="px-6 pb-8 pt-20 text-center">
          <motion.p
            variants={rise}
            initial="hidden"
            animate={revealed ? 'show' : 'hidden'}
            custom={0}
            className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-wine/80">
            {invitation.intro}
          </motion.p>

          <motion.h1
            variants={rise}
            initial="hidden"
            animate={revealed ? 'show' : 'hidden'}
            custom={1}
            className="mt-4 font-script text-[46px] leading-[1.05]">
            <span className="text-foil">{invitation.groom}</span>
          </motion.h1>

          <motion.span
            variants={rise}
            initial="hidden"
            animate={revealed ? 'show' : 'hidden'}
            custom={2}
            aria-hidden="true"
            className="block font-serif text-[22px] italic text-blush">
            &amp;
          </motion.span>

          <motion.h2
            variants={rise}
            initial="hidden"
            animate={revealed ? 'show' : 'hidden'}
            custom={3}
            className="font-script text-[50px] leading-[1.05]">
            <span className="text-foil">{invitation.bride}</span>
          </motion.h2>

          <motion.div
            variants={rise}
            initial="hidden"
            animate={revealed ? 'show' : 'hidden'}
            custom={4}
            className="mt-5">
            <Ornament />
            <p className="mt-4 font-sans text-[11px] font-medium tracking-[0.38em] text-wine">
              {invitation.day}
            </p>
            <p className="mt-1.5 font-serif text-[24px] font-medium tracking-[0.08em] text-plum">
              {invitation.date}
            </p>
          </motion.div>

          <motion.div
            variants={rise}
            initial="hidden"
            animate={revealed ? 'show' : 'hidden'}
            custom={5}
            className="mt-4">
            <p className="font-venue text-[25px] leading-tight text-wine">
              {invitation.venue}
            </p>
            <address className="mt-1 not-italic">
              {invitation.addressLines.map((line) =>
              <p
                key={line}
                className="font-sans text-[12px] tracking-[0.06em] leading-5 text-navy">
                  {line}
                </p>
              )}
            </address>
          </motion.div>
        </Panel>
      </div>
    </section>);

}
