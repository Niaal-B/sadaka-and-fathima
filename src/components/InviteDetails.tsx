import { invite } from '../data/invitation';
import { Backdrop } from './Backdrop';
import { Ornament } from './Ornament';
import { Panel } from './Panel';

export function InviteDetails() {
  return (
    <section
      aria-label="Invitation message"
      className="relative overflow-hidden bg-sand px-7 py-20 text-center">
      <Backdrop flipX position="center 40%" />

      <div className="relative z-10">
        <Panel className="px-6 py-10">
          <p dir="rtl" lang="ar" className="font-serif text-[20px] font-medium text-wine">
            {invite.bismillah}
          </p>

          <div className="mt-2 space-y-0.5">
            {invite.gratitude.map((line) =>
            <p key={line} className="font-serif text-[15px] italic text-navy">
                {line}
              </p>
            )}
          </div>

          <div className="mt-6">
            <Ornament />
          </div>

          <div className="mt-6 space-y-1">
            {invite.message.map((line) =>
            <p key={line} className="font-sans text-[13px] leading-6 text-ink">
                {line}
              </p>
            )}
          </div>

          <p className="mt-6 font-script text-[40px] leading-tight">
            {invite.groomFull.map((line) =>
            <span key={line} className="text-foil">
                {line}
              </span>
            )}
          </p>

          <span aria-hidden="true" className="block font-serif text-[20px] italic text-blush">
            &amp;
          </span>

          <p className="font-script text-[40px] leading-tight">
            {invite.brideFull.map((line) =>
            <span key={line} className="text-foil">
                {line}
              </span>
            )}
          </p>
        </Panel>
      </div>
    </section>);

}
