import React from 'react';
import { InvitationCard } from './components/InvitationCard';
import { InviteDetails } from './components/InviteDetails';
import { EventDetails } from './components/EventDetails';
import { FallingPetals } from './components/FallingPetals';
import { BottomNav } from './components/BottomNav';
import { MapModal } from './components/MapModal';
import { OpeningGate } from './components/OpeningGate';
import { RsvpModal } from './components/RsvpModal';
import { RsvpSection } from './components/RsvpSection';
import { useYouTubeAudio } from './hooks/useYouTubeAudio';
import { googleMapsUrl, googleMapsLink, youtubeMusicUrl, youtubeMusicStart } from './lib/env';
import { event } from './data/invitation';

export function App() {
  const [isMapOpen, setMapOpen] = React.useState(false);
  const [isOpened, setOpened] = React.useState(false);
  const [isRsvpOpen, setRsvpOpen] = React.useState(false);
  const { iframeRef, videoId, isPlaying, toggle, play, embedSrc, onIframeLoad } = useYouTubeAudio(youtubeMusicUrl, youtubeMusicStart);

  return (
    <main className="flex min-h-full w-full items-center justify-center bg-[#e6d3c1] sm:p-6">
      <div className="relative h-[100dvh] w-full max-w-[400px] overflow-hidden bg-sand shadow-2xl shadow-plum/30 sm:h-[660px] sm:rounded-[4px]">
        <div className="h-full overflow-y-auto overscroll-contain scroll-smooth">
          <InvitationCard revealed={isOpened} />
          <InviteDetails />
          <EventDetails onMapClick={() => setMapOpen(true)} />
          <RsvpSection />
        </div>

        <FallingPetals />

        {/* Action bar stays pinned to the bottom of the card while scrolling */}
        <div className="absolute inset-x-0 bottom-0 z-30">
          <BottomNav
            isMusicPlaying={isPlaying}
            musicAvailable={Boolean(videoId)}
            onToggleMusic={toggle}
            isMapOpen={isMapOpen}
            onOpenMap={() => setMapOpen(true)}
            isRsvpOpen={isRsvpOpen}
            onOpenRsvp={() => setRsvpOpen(true)} />

        </div>

        <MapModal
          open={isMapOpen}
          onClose={() => setMapOpen(false)}
          mapsUrl={googleMapsUrl}
          directionsUrl={googleMapsLink}
          venueName={event.venueName} />


        <RsvpModal open={isRsvpOpen} onClose={() => setRsvpOpen(false)} />

        <OpeningGate
          onOpen={() => {
            setOpened(true);
            play();
          }} />

        {/* Preloaded (paused, unmuted) so the seal tap can start it instantly — required on iPhone */}
        {embedSrc &&
        <iframe
          ref={iframeRef}
          src={embedSrc}
          onLoad={onIframeLoad}
          allow="autoplay; encrypted-media"
          style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }}
          title="Background music" />

        }
      </div>
    </main>);

}
