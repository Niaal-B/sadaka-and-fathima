import { invitation, event } from '../data/invitation';
import { Floral } from './Floral';
import { Ornament } from './Ornament';

type Props = {
  onMapClick: () => void;
};

export function EventDetails({ onMapClick }: Props) {
  return (
    <section
      aria-label="Event details"
      className="relative overflow-hidden bg-white px-8 pb-44 pt-16 text-center">
      
      {/* Decorative florals */}
      <Floral src={invitation.floralTop} origin="top right" className="right-0 top-0 w-[48%]" />
      <Floral src={invitation.floralTop} flipX origin="top right" delay={0.15} className="left-0 top-0 w-[48%]" />

      {/* Side garlands */}
      <Floral src={invitation.floralLeft} origin="top left" opacity={0.7} delay={0.3} className="left-0 top-[24%] w-[36%]" />
      <Floral src={invitation.floralLeft} flipX origin="top left" opacity={0.7} delay={0.45} className="right-0 top-[24%] w-[36%]" />

      {/* Bouquets rising from the bottom corners */}
      <Floral src={invitation.floralTop} flipY origin="top right" delay={0.5} className="right-0 bottom-16 w-[48%]" />
      <Floral src={invitation.floralTop} flipX flipY origin="top right" delay={0.65} className="left-0 bottom-16 w-[48%]" />
      

      <div className="relative z-10">
        <Ornament />

        <p className="mt-5 font-serif text-[24px] font-semibold text-[#5b6172]">
          {event.day}
        </p>
        <p className="mt-1 font-serif text-[26px] font-medium text-[#5b6172]">
          {event.date}
        </p>

        <div className="mt-7">
          <Ornament />
        </div>

        <h3 className="mt-8 font-sans text-[15px] font-medium tracking-[0.22em] text-[#5b6172]">
          {event.venueLabel}
        </h3>
        <div
          onClick={onMapClick}
          className="cursor-pointer hover:opacity-80 active:scale-[0.98] transition-transform relative z-50 w-full">
          <p className="mt-1 font-venue text-[27px] leading-tight text-[#8f6f9c]">
            {event.venueName}
          </p>
          <address className="mt-3 space-y-1.5 not-italic">
            {event.venueAddress.map((line) =>
            <p key={line} className="font-sans text-[14px] leading-5 text-navy">
                {line}
              </p>
            )}
          </address>
        </div>

        <h3 className="mt-10 font-sans text-[15px] font-medium tracking-[0.2em] text-[#5b6172]">
          {event.programmeLabel}
        </h3>
        <p className="mt-3 font-sans text-[15px] text-navy">{event.programmeTime}</p>
      </div>
    </section>);

}