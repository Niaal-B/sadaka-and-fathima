import { XIcon } from 'lucide-react';
import { RsvpForm } from './RsvpForm';

type Props = {
  open: boolean;
  onClose: () => void;
};

export function RsvpModal({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end bg-black/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="RSVP"
      onClick={onClose}>
      <div
        className="max-h-[90%] w-full animate-[slideUp_0.25s_ease-out] overflow-y-auto rounded-t-[26px] border-t border-gold/40 bg-cream p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-2xl"
        onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-start justify-between">
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.38em] text-wine/80">KINDLY RSVP</p>
            <h3 className="mt-1 font-serif text-[22px] font-semibold text-plum">Will you join us?</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close RSVP"
            className="rounded-full p-1.5 text-navy/60 transition-transform hover:bg-black/5 active:scale-90">
            <XIcon className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>
        <RsvpForm idPrefix="rsvp-modal" />
      </div>
    </div>);

}
