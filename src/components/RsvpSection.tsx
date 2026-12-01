import { InstagramIcon } from 'lucide-react';
import { Backdrop } from './Backdrop';
import { Ornament } from './Ornament';
import { Panel } from './Panel';
import { RsvpForm } from './RsvpForm';

export function RsvpSection() {
  return (
    <section
      id="rsvp"
      aria-label="RSVP"
      className="relative overflow-hidden bg-sand px-7 pb-28 pt-16 text-center">
      <Backdrop flipX flipY position="center 45%" />

      <div className="relative z-10">
        <Panel className="px-6 py-9">
          <p className="font-sans text-[10px] font-medium tracking-[0.42em] text-wine/80">KINDLY RSVP</p>
          <p className="mt-2 font-script text-[38px] leading-tight">
            <span className="text-foil">Will you join us?</span>
          </p>
          <p className="mt-1 font-sans text-[12px] leading-5 text-navy">
            Let us know if you can celebrate with us.
          </p>
          <div className="my-5">
            <Ornament />
          </div>
          <RsvpForm idPrefix="rsvp-section" />
        </Panel>

        {/* Designer credit */}
        <a
          href="https://www.instagram.com/niaal._/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-plum/55 px-3.5 py-1.5 font-sans text-[10px] tracking-[0.14em] text-cream/90 shadow-sm backdrop-blur-[2px] transition hover:bg-plum/70 active:scale-95">
          <InstagramIcon className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          <span>
            Designed by <span className="font-medium text-[#f3dc9f]">@niaal._</span>
          </span>
        </a>
      </div>
    </section>);

}
