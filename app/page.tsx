import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getSessionPlayer } from '@/lib/auth';
import { JsonLd } from '@/components/json-ld';
import { PixelStatPill } from '@/components/games';
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
};

// Q&A used both on-page (extractable prose) and as FAQPage structured data.
const FAQ: { q: string; a: string }[] = [
  {
    q: 'What is Spit Wars?',
    a: 'Spit Wars is a free, turn-based artillery game where rival teams of llamas and alpacas lob spit bombs, mortars, missiles and air strikes across destructible terrain. Wind and angle decide who eats grass.',
  },
  {
    q: 'Is Spit Wars free to play?',
    a: 'Yes. Spit Wars runs in your browser for free — no download required. Play solo against AI, pass-and-play locally, or battle a friend online.',
  },
  {
    q: 'Can I play Spit Wars online with friends?',
    a: 'Yes. Sign in with your email, create a room, and share the 6-character room code with a friend to play a live online match.',
  },
  {
    q: 'What weapons are in Spit Wars?',
    a: 'Five weapons: the Spit Bomb (bounces), the Mortar (high arc), the Missile (fast and wind-stable), the Air Strike (mark a target) and the Cluster (splits three ways).',
  },
];

const WEAPONS: { label: string; value: string; tone: 'accent' | 'accent-2' | 'warning' | 'info' | 'danger' }[] = [
  { label: 'SPIT BOMB', value: 'BOUNCE', tone: 'accent' },
  { label: 'MORTAR', value: 'HIGH ARC', tone: 'warning' },
  { label: 'MISSILE', value: 'FAST', tone: 'info' },
  { label: 'AIR STRIKE', value: 'MARK', tone: 'accent-2' },
  { label: 'CLUSTER', value: '×3', tone: 'danger' },
];

// Button styles mirror NeonButton (games/NeonButton.tsx) — kept inline here
// because we need Link semantics, not a <button>.
const neonBase =
  'inline-flex items-center justify-center gap-2 rounded-game-pill font-mono font-black uppercase ' +
  'transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-game-accent/60 ' +
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none w-full';
const neonPrimary =
  'h-14 px-10 text-base tracking-[4px] text-game-deep shadow-game-glow-md hover:shadow-game-glow-lg ' +
  'bg-[linear-gradient(180deg,var(--game-accent)_0%,color-mix(in_oklab,var(--game-accent)_70%,var(--game-accent-2))_100%)]';
const neonSecondary =
  'h-12 px-6 text-sm tracking-[4px] text-game-ink ' +
  'bg-[linear-gradient(180deg,var(--game-accent-2)_0%,color-mix(in_oklab,var(--game-accent-2)_70%,#000)_100%)] ' +
  'shadow-[0_0_30px_color-mix(in_oklab,var(--game-accent-2)_45%,transparent)]';
const neonGhost =
  'h-12 px-6 text-sm tracking-[4px] text-game-ink bg-transparent border border-game-border-strong hover:bg-game-surface hover:border-game-accent/60';

const modeChip =
  'inline-flex items-center justify-center min-h-11 px-3 rounded-game-sm border border-game-border-strong ' +
  'bg-game-surface/90 font-mono text-[10px] font-bold uppercase tracking-[2px] text-game-ink-muted ' +
  'hover:text-game-ink hover:border-game-accent/70 hover:shadow-game-glow-sm transition-colors';

function ArcadeHeading({ children }: { children: ReactNode }) {
  return (
    <h2
      className="text-center text-[22px] font-black uppercase text-game-ink"
      style={{
        fontFamily: 'var(--font-arcade)',
        letterSpacing: '0.08em',
        textShadow: '0 0 24px color-mix(in oklab, var(--game-accent) 35%, transparent)',
      }}
    >
      {children}
    </h2>
  );
}

export default async function Home() {
  const player = await getSessionPlayer();

  return (
    <div className="relative min-h-svh flex flex-col items-center overflow-hidden bg-game-deep text-game-ink p-4">
      {/* Structured data: the game itself + the on-page FAQ. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoGame',
          name: SITE_NAME,
          url: SITE_URL,
          description: SITE_DESCRIPTION,
          image: `${SITE_URL}/og.png`,
          inLanguage: 'en',
          applicationCategory: 'Game',
          genre: ['Artillery', 'Turn-based strategy', 'Casual'],
          gamePlatform: ['Web browser', 'Mobile web'],
          operatingSystem: 'Any (web browser)',
          playMode: ['SinglePlayer', 'MultiPlayer'],
          publisher: { '@id': `${SITE_URL}/#organization` },
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
          },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />

      {/* Accessible / crawlable page title (the visual title is the hero art). */}
      <h1 className="sr-only">{SITE_TITLE}</h1>

      {/* Hero — AI-generated title art */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-center"
      >
        <div
          className="relative w-[min(94vw,520px)] aspect-square mt-[2vh] opacity-95"
          style={{
            maskImage: 'radial-gradient(circle at center, black 55%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 55%, transparent 78%)',
          }}
        >
          <Image
            src="/title-hero.png"
            alt="Spit Wars — free turn-based llama artillery game"
            fill
            sizes="(max-width: 520px) 94vw, 520px"
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Foreground content positioned below the hero */}
      <div className="relative z-10 flex flex-col items-center mt-[44vh] sm:mt-[46vh] w-full max-w-md">
        <div className="text-[10px] tracking-[6px] font-mono text-game-ink-faint uppercase mb-4">
          early alpha · spit happens
        </div>

        <div className="w-full max-w-xs flex flex-col gap-3">
          <Link href="/game"        className={`${neonBase} ${neonPrimary}`}>PLAY</Link>
          <Link href="/online"      className={`${neonBase} ${neonSecondary}`}>PLAY ONLINE</Link>
          <Link href="/leaderboard" className={`${neonBase} ${neonGhost}`}>LEADERBOARD</Link>
        </div>

        {player ? (
          <div className="mt-6 text-center">
            <div className="text-[11px] text-game-ink-muted">
              Logged in as <span className="text-game-accent font-bold">{player.display_name?.trim() || player.username}</span>
            </div>
            <div className="text-[10px] text-game-ink-faint mt-0.5">
              W{player.wins} / L{player.losses}
            </div>
            <form action="/api/auth/logout" method="post" className="inline">
              <button type="submit" className="text-[10px] text-game-ink-faint hover:text-game-ink-muted mt-1 underline">
                logout
              </button>
            </form>
          </div>
        ) : (
          <div className="mt-6 text-center">
            <Link href="/auth" className="text-[11px] text-game-ink-muted hover:text-game-ink underline">
              Sign in to save your stats →
            </Link>
          </div>
        )}

        <div className="mt-8 mb-2 text-[9px] text-game-ink-faint tracking-[4px] uppercase">spitwars.com</div>

        {/* Arcade briefing — same SEO facts, HUD chrome instead of essay layout. */}
        <section className="w-full mt-4 mb-12">
          <div
            className="h-px w-full mb-6"
            style={{
              background:
                'linear-gradient(90deg, var(--game-accent), transparent 45%, transparent 55%, var(--game-accent-2))',
            }}
          />

          <ArcadeHeading>How to spit</ArcadeHeading>
          <p className="mt-1 text-center font-mono text-[9px] tracking-[4px] uppercase text-game-ink-faint">
            mission brief · free browser game
          </p>

          <div className="relative mt-4 rounded-game-md border border-game-border-strong bg-game-surface/90 overflow-hidden">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, transparent, transparent 2px, #000 3px)',
              }}
            />
            <div
              aria-hidden
              className="absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2 border-game-accent"
            />
            <div
              aria-hidden
              className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-game-accent-2"
            />
            <div
              aria-hidden
              className="absolute bottom-0 left-0 h-2 w-2 border-b-2 border-l-2 border-game-accent"
            />
            <div
              aria-hidden
              className="absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-game-accent-2"
            />

            <div className="relative z-10 p-4 space-y-3">
              <p className="font-mono text-[11px] leading-relaxed text-game-ink-muted">
                Spit Wars is a free turn-based llama artillery browser game where
                rival teams of llamas and alpacas take turns lobbing spit bombs,
                mortars, missiles, cluster shots and air strikes across
                destructible terrain.
              </p>
              <p className="font-mono text-[11px] leading-relaxed text-game-ink-muted">
                Every shot accounts for wind, angle and power — one well-aimed
                spit can carve the map and leave the other herd eating grass. No
                download, no install, no paywall. Play solo against AI,
                pass-and-play on one device, or battle a friend online with a
                shared room code. Pick your weapon, read the wind, climb the
                Spit Wars leaderboard, and spit your way to victory in this
                casual turn-based artillery duel made for quick matches and
                sticky rivalries.
              </p>
            </div>
          </div>

          {/* Teams */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <span
              className="rounded-game-sm border border-game-accent/50 bg-game-accent/10 px-3 py-1.5 font-mono text-[11px] font-black tracking-[3px] text-game-accent shadow-game-glow-sm"
            >
              LLAMAS
            </span>
            <span className="font-mono text-[10px] tracking-[4px] text-game-ink-faint">VS</span>
            <span
              className="rounded-game-sm border border-game-accent-2/50 bg-game-accent-2/10 px-3 py-1.5 font-mono text-[11px] font-black tracking-[3px] text-game-accent-2"
              style={{
                boxShadow: '0 0 18px color-mix(in oklab, var(--game-accent-2) 40%, transparent)',
              }}
            >
              ALPACAS
            </span>
          </div>

          {/* Mode links — internal links with game-chip styling */}
          <nav
            aria-label="Play modes"
            className="mt-5 flex flex-wrap items-center justify-center gap-2"
          >
            <Link href="/game" className={modeChip}>
              Solo vs AI
            </Link>
            <Link href="/online" className={modeChip}>
              Online duel
            </Link>
            <Link href="/leaderboard" className={modeChip}>
              Spit Wars leaderboard
            </Link>
          </nav>

          {/* Loadout */}
          <div className="mt-8">
            <ArcadeHeading>Loadout</ArcadeHeading>
            <p className="mt-1 text-center font-mono text-[9px] tracking-[4px] uppercase text-game-ink-faint">
              five weapons · pick your spit
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {WEAPONS.map((w) => (
                <PixelStatPill key={w.label} label={w.label} value={w.value} tone={w.tone} />
              ))}
            </div>
          </div>

          {/* Intel / FAQ */}
          <div className="mt-8">
            <ArcadeHeading>Intel</ArcadeHeading>
            <p className="mt-1 text-center font-mono text-[9px] tracking-[4px] uppercase text-game-ink-faint">
              faq · field notes
            </p>
            <dl className="mt-4 space-y-2">
              {FAQ.map((f, i) => (
                <div
                  key={f.q}
                  className="rounded-game-sm border border-game-border bg-game-bg/80 px-3 py-2.5"
                >
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[2px] text-game-accent">
                    <span className="text-game-ink-faint mr-2">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {f.q}
                  </dt>
                  <dd className="mt-1.5 font-mono text-[11px] leading-relaxed text-game-ink-muted">
                    {f.a}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
    </div>
  );
}
