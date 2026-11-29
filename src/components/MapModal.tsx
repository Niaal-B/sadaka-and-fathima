import { XIcon, NavigationIcon } from 'lucide-react';
import { toMapEmbedUrl } from '../lib/env';

type Props = {
  open: boolean;
  onClose: () => void;
  mapsUrl: string;
  directionsUrl: string;
  venueName: string;
};

export function MapModal({ open, onClose, mapsUrl, directionsUrl, venueName }: Props) {
  if (!open) return null;
  const embedSrc = toMapEmbedUrl(mapsUrl);

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end bg-black/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Venue location"
      onClick={onClose}>

      <div
        className="w-full animate-[slideUp_0.25s_ease-out] rounded-t-2xl bg-white p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-2xl"
        onClick={(e) => e.stopPropagation()}>

        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-serif text-lg font-semibold text-wine">{venueName}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close map"
            className="rounded-full p-1.5 text-navy/60 transition-transform active:scale-90 hover:bg-black/5">

            <XIcon className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-black/10 bg-sand">
          {embedSrc ?
          <iframe
            key={embedSrc}
            src={embedSrc}
            className="h-56 w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Venue map preview" /> :


          <div className="flex h-40 items-center justify-center px-6 text-center font-sans text-[13px] text-navy/60">
              Map preview isn't available for this link — tap below to open it directly.
            </div>
          }
        </div>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-wine py-3 font-sans text-sm font-medium text-white transition-transform active:scale-95">

          <NavigationIcon className="h-4 w-4" strokeWidth={1.6} />
          Get Directions
        </a>
      </div>
    </div>);

}
