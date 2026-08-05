import React from 'react';
import {
  PlaySquareIcon,
  CalendarIcon,
  MapPinIcon,
  MessageSquareIcon,
  MailIcon } from
'lucide-react';

type NavItem = {
  label: string;
  Icon: typeof PlaySquareIcon;
};

const items: NavItem[] = [
{ label: 'Music', Icon: PlaySquareIcon },
{ label: 'Calendar', Icon: CalendarIcon },
{ label: 'Map', Icon: MapPinIcon },
{ label: 'Contact', Icon: MessageSquareIcon },
{ label: 'RSVP', Icon: MailIcon }];


export function BottomNav() {
  const [active, setActive] = React.useState('Map');

  return (
    <nav
      aria-label="Invitation actions"
      className="bg-taupe/90 px-2 pt-3 pb-3 backdrop-blur-sm">
      
      <ul className="grid grid-cols-5">
        {items.map(({ label, Icon }) => {
          const isActive = active === label;
          return (
            <li key={label} className="flex">
              <button
                type="button"
                onClick={() => setActive(label)}
                aria-current={isActive ? 'true' : undefined}
                className={`flex w-full flex-col items-center gap-1.5 rounded-lg py-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                isActive ? 'text-white' : 'text-white/85 hover:text-white'}`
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