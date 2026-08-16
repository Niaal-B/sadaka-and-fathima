import React from 'react';
import { InvitationCard } from './components/InvitationCard';
import { InviteDetails } from './components/InviteDetails';
import { EventDetails } from './components/EventDetails';
import { Gallery } from './components/Gallery';
import { BottomNav } from './components/BottomNav';
import { MapModal } from './components/MapModal';
import { ContactModal } from './components/ContactModal';
import { useYouTubeAudio } from './hooks/useYouTubeAudio';
import { googleMapsUrl, youtubeMusicUrl, brideContact, groomContact } from './lib/env';
import { event } from './data/invitation';

export function App() {
  const [isMapOpen, setMapOpen] = React.useState(false);
  const [isContactOpen, setContactOpen] = React.useState(false);
  const { iframeRef, videoId, isPlaying, toggle } = useYouTubeAudio(youtubeMusicUrl);

  return (
    <main className="flex min-h-full w-full items-center justify-center bg-[#efe9e2] sm:p-6">
      <div className="relative h-[100dvh] w-full max-w-[400px] overflow-hidden bg-white shadow-xl sm:h-[660px] sm:rounded-[4px]">
        <div className="h-full overflow-y-auto overscroll-contain scroll-smooth">
          <InvitationCard />
          <InviteDetails />
          <EventDetails onMapClick={() => setMapOpen(true)} />
          <Gallery />
        </div>

        {/* Action bar stays pinned to the bottom of the card while scrolling */}
        <div className="absolute inset-x-0 bottom-0 z-30">
          <BottomNav
            isMusicPlaying={isPlaying}
            musicAvailable={Boolean(videoId)}
            onToggleMusic={toggle}
            isMapOpen={isMapOpen}
            onOpenMap={() => setMapOpen(true)}
            isContactOpen={isContactOpen}
            onOpenContact={() => setContactOpen(true)} />

        </div>

        <MapModal
          open={isMapOpen}
          onClose={() => setMapOpen(false)}
          mapsUrl={googleMapsUrl}
          venueName={event.venueName} />


        <ContactModal
          open={isContactOpen}
          onClose={() => setContactOpen(false)}
          contacts={[
          { role: "Bride's Side", name: brideContact.name, phone: brideContact.phone },
          { role: "Groom's Father", name: groomContact.name, phone: groomContact.phone }]} />



        {videoId &&
        <iframe
          ref={iframeRef}
          src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=1&mute=1&loop=1&playlist=${videoId}&playsinline=1&controls=0&start=32`}
          allow="autoplay; encrypted-media"
          style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }}
          title="Background music" />

        }
      </div>
    </main>);

}
