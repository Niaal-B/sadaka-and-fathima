import React from 'react';
import { invitation, invite } from '../data/invitation';

export function InviteDetails() {
  return (
    <section
      aria-label="Invitation message"
      className="relative overflow-hidden bg-white px-8 pb-10 pt-12 text-center">
      
      {/* Decorative florals */}
      <img
        src={invitation.floralTop}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-10 w-48 select-none opacity-90 mix-blend-multiply" />
      
      <img
        src={invitation.floralLeft}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 bottom-0 w-40 select-none opacity-90 mix-blend-multiply" />
      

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

        <h2 className="mt-7 font-serif text-[21px] font-semibold tracking-wide text-[#5b6172]">
          {invite.host}
        </h2>
        <p className="mt-4 font-sans text-[13px] text-navy">{invite.hostFather}</p>

        <p className="mt-6 font-sans text-[15px] font-semibold text-[#4a5568]">
          {invite.house}
        </p>
        <p className="mt-1 font-sans text-[14px] text-navy">{invite.houseArea}</p>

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

        <p className="mt-4 font-sans text-[13px] text-navy">{invite.groomParent}</p>
      </div>
    </section>);

}