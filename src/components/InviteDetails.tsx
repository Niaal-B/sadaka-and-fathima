import React from 'react';
import { invitation, invite } from '../data/invitation';
import { Floral } from './Floral';

export function InviteDetails() {
  return (
    <section
      aria-label="Invitation message"
      className="relative overflow-hidden bg-white px-8 pb-10 pt-12 text-center">
      
      {/* Decorative florals */}
      <Floral src={invitation.floralTop} origin="top right" className="right-0 top-0 w-[52%]" />
      <Floral src={invitation.floralTop} flipX origin="top right" delay={0.15} className="left-0 top-0 w-[52%]" />

      {/* Garlands rising along both sides */}
      <Floral src={invitation.floralLeft} origin="bottom left" opacity={0.85} delay={0.3} className="left-0 bottom-0 w-[40%]" />
      <Floral src={invitation.floralLeft} flipX origin="bottom left" opacity={0.85} delay={0.45} className="right-0 bottom-0 w-[40%]" />

      

      <div className="relative z-10">
        <p
          dir="rtl"
          lang="ar"
          className="font-serif text-[19px] font-medium text-ink">
          
          {invite.bismillah}
        </p>

        <div className="mt-2 space-y-0.5">
          {invite.gratitude.map((line) =>
          <p key={line} className="font-sans text-[14px] text-ink">
              {line}
            </p>
          )}
        </div>

        <div className="mt-9 space-y-1">
          {invite.message.map((line) =>
          <p key={line} className="font-sans text-[14px] leading-6 text-navy">
              {line}
            </p>
          )}
        </div>

        <p className="mt-7 font-venue text-[30px] leading-tight text-gold">
          {invite.brideFull.map((line) =>
          <span key={line} className="block">
              {line}
            </span>
          )}
        </p>

        <span
          aria-hidden="true"
          className="my-1 block font-script text-2xl text-goldsoft/80">
          
          &amp;
        </span>

        <p className="font-venue text-[30px] leading-tight text-gold">
          {invite.groomFull.map((line) =>
          <span key={line} className="block">
              {line}
            </span>
          )}
        </p>
      </div>
    </section>);

}