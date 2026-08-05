import { invitation, event } from '../data/invitation';
import { Ornament } from './Ornament';

export function EventDetails() {
  const handleMapClick = () => {
    window.open('https://maps.google.com/?q=Kerala+Kalamandalam+Auditorium+Cheruthuruthy+Thrissur', '_blank');
  };
  return (
    <section
      aria-label="Event details"
      className="relative overflow-hidden bg-white px-8 pb-28 pt-8 text-center">
      
      {/* Decorative florals */}
      <img
        src={invitation.floralTop}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-6 w-44 select-none opacity-90 mix-blend-multiply" />
      
      <img
        src={invitation.floralLeft}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 bottom-0 w-32 select-none opacity-90 mix-blend-multiply" />
      

      <div className="relative z-10">
        <Ornament />

        <p className="mt-5 font-serif text-[24px] font-semibold text-[#5b6172]">
          {event.day}
        </p>
        <p className="mt-1 font-serif text-[26px] font-medium text-[#5b6172]">
          {event.date}
        </p>
        <p className="mt-2 font-sans text-[13px] text-taupe">{event.hijri}</p>

        <div className="mt-7">
          <Ornament />
        </div>

        <h3 className="mt-8 font-sans text-[15px] font-medium tracking-[0.22em] text-[#5b6172]">
          {event.venueLabel}
        </h3>
        <div
          onClick={handleMapClick}
          className="cursor-pointer hover:opacity-80 transition-opacity relative z-50 w-full">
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