import type { Metadata } from 'next';
import Link from 'next/link';
import GameClient from './game-client';

export const metadata: Metadata = {
  title: 'Play Solo',
  description:
    'Play Spit Wars solo in your browser — battle the AI or pass-and-play on one device. Aim, mind the wind, and spit your way to victory across destructible terrain.',
  alternates: { canonical: '/game' },
  openGraph: {
    title: 'Play Spit Wars — Solo Artillery Battle',
    description:
      'Battle the AI or pass-and-play. Aim, mind the wind, and spit your way to victory.',
    url: '/game',
  },
};

export default function GamePage() {
  return (
    <>
      {/* SSR crawlable intro + internal link back to the homepage. */}
      <nav className="sr-only" aria-label="Spit Wars">
        <h1>Play Spit Wars solo</h1>
        <p>
          Spit Wars is a free turn-based llama artillery browser game. Aim spit
          bombs, mortars and missiles across destructible terrain — battle the AI
          or pass-and-play on one device.
        </p>
        <Link href="/">Spit Wars — free turn-based llama artillery game</Link>
        <Link href="/online">Play Spit Wars online</Link>
        <Link href="/leaderboard">Spit Wars leaderboard</Link>
      </nav>
      <GameClient />
    </>
  );
}
