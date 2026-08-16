import { XIcon, PhoneIcon, MessageCircleIcon } from 'lucide-react';
import { toTelLink, toWhatsAppLink } from '../lib/env';

type Contact = {
  role: string;
  name: string;
  phone: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  contacts: Contact[];
};

export function ContactModal({ open, onClose, contacts }: Props) {
  if (!open) return null;
  const reachable = contacts.filter((c) => c.phone);

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end bg-black/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Contact details"
      onClick={onClose}>

      <div
        className="w-full animate-[slideUp_0.25s_ease-out] rounded-t-2xl bg-white p-5 pb-[calc(1.75rem+env(safe-area-inset-bottom))] shadow-2xl"
        onClick={(e) => e.stopPropagation()}>

        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-serif text-lg font-semibold text-[#5b6172]">Contact Us</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contacts"
            className="rounded-full p-1.5 text-navy/60 transition-transform active:scale-90 hover:bg-black/5">

            <XIcon className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {reachable.length === 0 ?
        <p className="py-6 text-center font-sans text-[13px] text-navy/60">
            Contact numbers aren't configured yet.
          </p> :

        <div className="space-y-3">
            {reachable.map((c) =>
          <div key={c.role} className="rounded-xl border border-black/10 bg-[#faf7f3] p-4 text-left">
                <p className="font-sans text-[11px] font-medium uppercase tracking-wide text-taupe">
                  {c.role}
                </p>
                <p className="mt-0.5 font-serif text-[17px] font-medium text-[#5b6172]">
                  {c.name}
                </p>
                <p className="mt-0.5 font-sans text-[13px] text-navy/70">{c.phone}</p>
                <div className="mt-3 flex gap-2">
                  <a
                href={toTelLink(c.phone)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#8f6f9c] py-2.5 font-sans text-sm font-medium text-white transition-transform active:scale-95">

                    <PhoneIcon className="h-4 w-4" strokeWidth={1.6} />
                    Call
                  </a>
                  <a
                href={toWhatsAppLink(c.phone)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#3d4a6b] py-2.5 font-sans text-sm font-medium text-white transition-transform active:scale-95">

                    <MessageCircleIcon className="h-4 w-4" strokeWidth={1.6} />
                    WhatsApp
                  </a>
                </div>
              </div>
          )}
          </div>
        }
      </div>
    </div>);

}
