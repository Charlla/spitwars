import type { Metadata } from 'next';
import Link from 'next/link';
import { getSessionPlayer } from '@/lib/auth';
import { RoomLobby } from '@/components/room-lobby';

export const metadata: Metadata = {
  title: 'Play Online',
  description:
    'Play Spit Wars online against a friend. Sign in, create a room, and share your 6-character room code for a live turn-based artillery duel.',
  alternates: { canonical: '/online' },
  openGraph: {
    title: 'Play Spit Wars Online',
    description:
      'Create a room, share your code, and battle a friend in a live artillery match.',
    url: '/online',
  },
};

export default async function OnlinePage() {
  // Guests are allowed — player may be null.
  const player = await getSessionPlayer();
  return (
    <>
      {/* SSR crawlable intro + internal link back to the homepage. */}
      <nav className="sr-only" aria-label="Spit Wars">
        <h1>Play Spit Wars online</h1>
        <p>
          Spit Wars online multiplayer: sign in, create a room, and share a
          6-character code for a live turn-based llama artillery duel with a
          friend.
        </p>
        <Link href="/">Spit Wars — free turn-based llama artillery game</Link>
        <Link href="/game">Play Spit Wars solo</Link>
        <Link href="/leaderboard">Spit Wars leaderboard</Link>
      </nav>
      <RoomLobby player={player} />
    </>
  );
}
