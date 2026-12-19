/**
 * Doyle's Guide crests (D-77). The badges Doyle's issues, newest first, so the recognition can be
 * seen at a glance instead of read (Chad, 16 Dec 2026). The written, year-by-year list lives
 * once, on About us (#recognition): that is the version written for search. Everywhere else
 * shows these crests with one short line and a link to it.
 *
 * Source files are the firm's own uploads to the old WordPress media library (Dec 2025),
 * trimmed and converted to WebP. Labels and alt text follow what each crest actually says,
 * not the WordPress titles, several of which are wrong. The two 2027 crests come from the
 * Doyle's packs Chad emailed on 16 Dec 2026 (D-80), picked to match Tash's written table:
 * Leading Family Law and Recommended Parenting Law.
 *
 * Only Tash's own crests are shown, matching her profile (rewrites/profiles/tash-nolan.json):
 * the 2024 Leading Parenting crest is left out because her written table says Recommended
 * (Ben, 15 Dec 2026), and the 2025 Recommended Family Law crest is left out until we know
 * whose it is.
 *
 * The files have white backgrounds. On light sections `mix-blend-mode: multiply` drops the
 * white; on deep navy each crest sits on a small Bone tile.
 */
export interface Crest { year: number; level: 'Leading' | 'Recommended'; area: string; file: string }

export const CRESTS: Crest[] = [
  { year: 2027, level: 'Leading', area: 'Family Law', file: 'doyles-guide-2027-leading-family-law' },
  { year: 2027, level: 'Recommended', area: 'Parenting Law', file: 'doyles-guide-2027-recommended-parenting-law' },
  { year: 2026, level: 'Leading', area: 'Parenting Law', file: 'doyles-guide-2026-leading-parenting-law' },
  { year: 2026, level: 'Recommended', area: 'Family Law', file: 'doyles-guide-2026-recommended-family-law' },
  { year: 2026, level: 'Recommended', area: 'Complex & High Value Family Law', file: 'doyles-guide-2026-recommended-complex-high-value-family-law' },
  { year: 2025, level: 'Leading', area: 'Family Law', file: 'doyles-guide-2025-leading-family-law' },
  { year: 2024, level: 'Recommended', area: 'Family Law', file: 'doyles-guide-2024-recommended-family-law' },
  { year: 2023, level: 'Recommended', area: 'Family Law', file: 'doyles-guide-2023-recommended-family-law' },
];

const altFor = (c: Crest) => `Doyle's Guide ${c.year}, ${c.level}, ${c.area}`;

interface Props {
  /** 'deep' puts each crest on a light tile for the navy band. */
  tone?: 'light' | 'deep';
  /** Crest size in px at full width; shrinks on phones so three sit on a row. */
  size?: number;
  align?: 'start' | 'center';
}

export function DoylesCrests({ tone = 'light', size = 104, align = 'center' }: Props) {
  const deep = tone === 'deep';
  return (
    <ul aria-label="Doyle's Guide recognition" data-doyles-crests="true" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', gap: deep ? '14px' : '8px 18px' }}>
      {CRESTS.map((c) => (
        <li key={c.file} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', ...(deep ? { background: '#FEFDFB', borderRadius: '3px', padding: '8px' } : {}) }}>
          <img src={`/images/${c.file}.webp`} width={278} height={278} alt={altFor(c)} title={altFor(c)} loading="lazy" decoding="async" style={{ display: 'block', width: `clamp(64px, 22vw, ${size}px)`, height: 'auto', aspectRatio: '1 / 1', objectFit: 'contain', mixBlendMode: 'multiply' }} />
        </li>
      ))}
    </ul>
  );
}
