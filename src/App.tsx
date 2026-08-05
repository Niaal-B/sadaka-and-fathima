import React from 'react';
import { InvitationCard } from './components/InvitationCard';
import { InviteDetails } from './components/InviteDetails';
import { EventDetails } from './components/EventDetails';
import { BottomNav } from './components/BottomNav';

export function App() {
  return (
    <main className="flex min-h-full w-full items-center justify-center bg-[#efe9e2] sm:p-6">
      <div className="relative h-[100dvh] w-full max-w-[400px] overflow-hidden bg-white shadow-xl sm:h-[660px] sm:rounded-[4px]">
        <div className="h-full overflow-y-auto overscroll-contain">
          <InvitationCard />
          <InviteDetails />
          <EventDetails />
        </div>

        {/* Action bar stays pinned to the bottom of the card while scrolling */}
        <div className="absolute inset-x-0 bottom-0 z-30">
          <BottomNav />
        </div>
      </div>
    </main>);

}