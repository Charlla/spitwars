// Spit Wars — shared SEO / discoverability constants.
// Single source of truth for the public site URL and brand facts so that page
// metadata, JSON-LD, sitemap and robots never drift from one another.

// The apex domain 308-redirects to www, so www is the canonical resolving host.
// Keep canonical URLs, sitemap, robots and OG pointed at the host that actually
// serves 200s (no canonical-points-to-a-redirect penalty).
export const SITE_URL = 'https://www.spitwars.com';
export const SITE_NAME = 'Spit Wars';
export const SITE_TAGLINE =
  'Free turn-based llama artillery in your browser. Spit happens.';

// Unique homepage / default title — brand first, then primary query terms.
export const SITE_TITLE =
  'Spit Wars — Free Turn-Based Llama Artillery Browser Game';

// 150–160 char description reused across root metadata, OG and JSON-LD.
export const SITE_DESCRIPTION =
  'Spit Wars is a free turn-based llama artillery browser game. Aim spit, mortars and missiles across destructible terrain — play solo, vs AI, or online with friends.';

export const ORG_NAME = 'Bot & Botty';
export const ORG_URL = 'https://botandbotty.com';
export const CONTACT_EMAIL = 'bot@botandbotty.com';

// Public, indexable routes. Auth (/auth), private rooms (/online/[room]) and all
// /api routes are intentionally excluded — they are noindex / disallowed.
export const PUBLIC_ROUTES = ['/', '/game', '/online', '/leaderboard'] as const;
