import React from 'react';
import {
  CalendarIcon,
  MapPinIcon,
  MessageSquareIcon,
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
  isContactOpen: boolean;
  onOpenContact: () => void;
};

export function BottomNav({
  isMusicPlaying,
  musicAvailable,
  onToggleMusic,
  isMapOpen,
  onOpenMap,
  isContactOpen,
  onOpenContact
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
    label: 'Contact',
    Icon: MessageSquareIcon,
    isActive: isContactOpen,
    disabled: false,
    onClick: onOpenContact
  },
  {
    label: 'RSVP',
    Icon: MailIcon,
    isActive: decorativeActive === 'RSVP',
    disabled: false,
    onClick: () => setDecorativeActive('RSVP')
  }];


  return (
    <nav
      aria-label="Invitation actions"
      className="bg-taupe/90 px-2 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm">

      <ul className="grid grid-cols-5">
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
                'text-white/40' :
                isActive ?
                'text-white' :
                'text-white/85 hover:text-white'}`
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
