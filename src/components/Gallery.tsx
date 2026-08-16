import React from 'react';
import { ImageOffIcon, ExternalLinkIcon } from 'lucide-react';
import { Ornament } from './Ornament';
import { googleDriveUrl } from '../lib/env';

// Placeholder pre-wedding shoot photos — swap these for the couple's own photos
// (or point VITE_GOOGLE_DRIVE_URL below at the real album).
const shootPhotos = [
{
  src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
  alt: 'Bride and groom pre-wedding photo',
  className: 'col-span-2 aspect-[16/10]'
},
{
  src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80',
  alt: 'Wedding rings',
  className: 'aspect-square'
},
{
  src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=500&q=80',
  alt: 'Couple holding hands',
  className: 'aspect-square'
}];


function PhotoTile({ src, alt, className }: {src: string;alt: string;className: string;}) {
  const [broken, setBroken] = React.useState(false);

  return (
    <div className={`overflow-hidden rounded-xl bg-[#efe9e2] ${className}`}>
      {broken ?
      <div className="flex h-full w-full items-center justify-center text-navy/30">
          <ImageOffIcon className="h-6 w-6" strokeWidth={1.4} />
        </div> :

      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setBroken(true)}
        className="h-full w-full object-cover" />

      }
    </div>);

}

export function Gallery() {
  return (
    <section
      aria-label="Photos and videos"
      className="relative bg-[#efe9e2] px-6 pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-8 text-center">

      <Ornament />
      <h3 className="mt-5 font-sans text-[15px] font-medium tracking-[0.22em] text-[#5b6172]">
        MOMENTS
      </h3>
      <p className="mt-2 font-serif text-[15px] text-navy/70">Photos &amp; videos from us</p>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        {shootPhotos.map((photo) =>
        <PhotoTile key={photo.src} {...photo} />
        )}
      </div>

      {googleDriveUrl &&
      <a
        href={googleDriveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#8f6f9c]/40 px-5 py-2.5 font-sans text-[13px] font-medium text-[#8f6f9c] transition-transform active:scale-95 hover:bg-[#8f6f9c]/5">

          View Full Gallery
          <ExternalLinkIcon className="h-3.5 w-3.5" strokeWidth={1.8} />
        </a>
      }
    </section>);

}
