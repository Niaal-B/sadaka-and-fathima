import { MapPinIcon } from 'lucide-react';
import { event } from '../data/invitation';
import { Backdrop } from './Backdrop';
import { Ornament } from './Ornament';
import { Panel } from './Panel';

type Props = {
  onMapClick: () => void;
};

export function EventDetails({ onMapClick }: Props) {
  return (
    <section
      aria-label="Event details"
      className="relative overflow-hidden bg-sand px-7 pb-32 pt-20 text-center">
      <Backdrop flipY position="center 60%" />

      <div className="relative z-10">
        <Panel className="px-6 py-10">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.42em] text-wine/80">
            Save the date
          </p>
          <p className="mt-4 font-serif text-[22px] font-semibold tracking-[0.04em] text-wine">
            {event.day}
          </p>
          <p className="mt-0.5 font-serif text-[26px] font-medium text-plum">{event.date}</p>

          <div className="mt-6">
            <Ornament />
          </div>

          <h3 className="mt-6 font-sans text-[11px] font-medium tracking-[0.38em] text-wine/80">
            {event.venueLabel}
          </h3>
          <button
            type="button"
            onClick={onMapClick}
            className="mt-1 w-full transition-transform hover:opacity-85 active:scale-[0.98]">
            <p className="font-venue text-[30px] leading-tight text-wine">{event.venueName}</p>
            <address className="mt-2 space-y-1 not-italic">
              {event.venueAddress.map((line) =>
              <p key={line} className="font-sans text-[13px] leading-5 text-ink">
                  {line}
                </p>
              )}
            </address>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-white/40 px-3.5 py-1 font-sans text-[11px] tracking-[0.12em] text-wine">
              <MapPinIcon className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              VIEW MAP
            </span>
          </button>

          <h3 className="mt-8 font-sans text-[11px] font-medium tracking-[0.38em] text-wine/80">
            {event.programmeLabel}
          </h3>
          <p className="mt-2 font-serif text-[20px] font-medium text-plum">{event.programmeTime}</p>
        </Panel>
      </div>
    </section>);

}
