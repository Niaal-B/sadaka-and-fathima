import { Backdrop } from './Backdrop';
import { Ornament } from './Ornament';
import { Panel } from './Panel';
import { RsvpForm } from './RsvpForm';

export function RsvpSection() {
  return (
    <section
      id="rsvp"
      aria-label="RSVP"
      className="relative overflow-hidden bg-sand px-7 pb-32 pt-16 text-center">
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
      </div>
    </section>);

}
