// Fallbacks shown only when the Dune API (lib/dune.ts) is unavailable.
// Values from Dune as of 2026-12-10.
export const ALL_TIME_VOLUME_LABEL = '$44B+';
export const TOTAL_FEES_LABEL = '$71M+';
// Fallback for the chain count (verified chains in the Airtable "NI - Chain Icons" table).
export const CHAIN_COUNT_FALLBACK = 37;

export function formatVolume(usd: number): string {
  if (usd >= 1_000_000_000) {
    return `$${Math.floor(usd / 1_000_000_000)}B+`;
  }
  if (usd >= 1_000_000) {
    return `$${Math.floor(usd / 1_000_000)}M+`;
  }
  return `$${Math.floor(usd / 1_000)}K+`;
}
