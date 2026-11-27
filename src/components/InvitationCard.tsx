import React from 'react';
import { motion } from 'framer-motion';
import { invitation } from '../data/invitation';
import { Floral } from './Floral';

const rise = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }
  })
};

export function InvitationCard() {
  return (
    <section
      aria-label="Wedding announcement"
      className="relative flex w-full shrink-0 flex-col overflow-hidden bg-white"
      style={{ height: '100%' }}>
      
      {/* Top corner bouquets */}
      <Floral
        src={invitation.floralTop}
        origin="top right"
        delay={0.2}
        className="right-0 top-0 w-[56%]" />
      <Floral
        src={invitation.floralTop}
        flipX
        origin="top right"
        delay={0.35}
        className="left-0 top-0 w-[56%]" />

      {/* Side garlands framing the names */}
      <Floral
        src={invitation.floralLeft}
        origin="top left"
        opacity={0.5}
        delay={0.6}
        className="left-0 top-[14%] w-[34%]" />
      <Floral
        src={invitation.floralLeft}
        flipX
        origin="top left"
        opacity={0.5}
        delay={0.75}
        className="right-0 top-[14%] w-[34%]" />

      {/* Floral bottom artwork */}
      <Floral
        src={invitation.floralImage}
        origin="bottom left"
        delay={0.4}
        className="inset-x-0 bottom-[64px]"
        style={{ height: '60%' }}
        imgClassName="!h-full object-cover object-bottom"
        imgStyle={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, #000 24%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 24%)'
        }} />


      <div className="relative z-10 flex flex-1 flex-col items-center px-8 pb-[64px] pt-[22%] text-center">
        <motion.p
          variants={rise}
          initial="hidden"
          animate="show"
          custom={0}
          className="font-serif text-[15px] tracking-[0.06em] text-ink">
          
          {invitation.intro}
        </motion.p>

        <motion.h1
          variants={rise}
          initial="hidden"
          animate="show"
          custom={1}
          className="mt-3 font-script text-[56px] leading-[1.05] text-gold">
          
          {invitation.bride}
        </motion.h1>

        <motion.span
          variants={rise}
          initial="hidden"
          animate="show"
          custom={2}
          aria-hidden="true"
          className="my-1 font-script text-3xl text-goldsoft/80">
          
          &amp;
        </motion.span>

        <motion.h2
          variants={rise}
          initial="hidden"
          animate="show"
          custom={3}
          className="font-script text-[56px] leading-[1.05] text-gold">
          
          {invitation.groom}
        </motion.h2>

        <motion.div
          variants={rise}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-7 space-y-1.5">
          
          <p className="font-sans text-[15px] font-normal tracking-[0.14em] text-ink">
            {invitation.day}
          </p>
          <p className="font-sans text-[15px] font-normal tracking-[0.08em] text-navy">
            {invitation.date}
          </p>
        </motion.div>

        <motion.div
          variants={rise}
          initial="hidden"
          animate="show"
          custom={5}
          className="mt-5">
          
          <p className="font-venue text-[26px] leading-tight text-[#8f6f9c]">
            {invitation.venue}
          </p>
          <address className="mt-1.5 not-italic">
            {invitation.addressLines.map((line) =>
            <p
              key={line}
              className="font-sans text-[13px] font-normal leading-6 text-navy">
              
                {line}
              </p>
            )}
          </address>
        </motion.div>
      </div>
    </section>);

}