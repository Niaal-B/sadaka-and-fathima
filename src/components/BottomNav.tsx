import React from 'react';
import {
  CalendarIcon,
  MapPinIcon,
  MailIcon,
  Volume2Icon,
  VolumeXIcon } from
'lucide-react';

type Props = {
  isMusicPlaying: boolean;
  musicAvailable: boolean;
  onToggleMusic: () => void;
  isMapOpen: boolean;
  onOpenMap: () => void;
  isRsvpOpen: boolean;
  onOpenRsvp: () => void;
};

export function BottomNav({
  isMusicPlaying,
  musicAvailable,
  onToggleMusic,
  isMapOpen,
  onOpenMap,
  isRsvpOpen,
  onOpenRsvp
}: Props) {
  const [decorativeActive, setDecorativeActive] = React.useState<string | null>(null);

  const items = [
  {
    label: 'Music',
    Icon: isMusicPlaying ? Volume2Icon : VolumeXIcon,
    isActive: isMusicPlaying,
    disabled: !musicAvailable,
    onClick: onToggleMusic
  },
  {
    label: 'Calendar',
    Icon: CalendarIcon,
    isActive: decorativeActive === 'Calendar',
    disabled: false,
    onClick: () => setDecorativeActive('Calendar')
  },
  {
    label: 'Map',
    Icon: MapPinIcon,
    isActive: isMapOpen,
    disabled: false,
    onClick: onOpenMap
  },
  {
    label: 'RSVP',
    Icon: MailIcon,
    isActive: isRsvpOpen,
    disabled: false,
    onClick: onOpenRsvp
  }];


  return (
    <nav
      aria-label="Invitation actions"
      className="border-t border-goldsoft/40 bg-plum/85 px-2 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm">

      <ul className="grid grid-cols-4">
        {items.map(({ label, Icon, isActive, disabled, onClick }) => {
          return (
            <li key={label} className="flex">
              <button
                type="button"
                onClick={onClick}
                disabled={disabled}
                aria-current={isActive ? 'true' : undefined}
                className={`flex w-full flex-col items-center gap-1.5 rounded-lg py-1 transition-all active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                disabled ?
                'text-cream/35' :
                isActive ?
                'text-[#f3dc9f]' :
                'text-cream/85 hover:text-[#f3dc9f]'}`
                }>

                <Icon className="h-6 w-6" strokeWidth={1.4} aria-hidden="true" />
                <span className="font-sans text-[11px] font-light tracking-wide">
                  {label}
                </span>
              </button>
            </li>);

        })}
      </ul>
    </nav>);

}
