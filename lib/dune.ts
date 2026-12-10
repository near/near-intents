// Server-only: reads DUNE_API_KEY. Do not import from client components.
// Source dashboard: https://dune.com/near/near-intents (public + confidential intents).
//
// We only read the latest *stored* result of each query (no execution is triggered),
// limited to the single row/column we need, and cache it for 24h so the Dune API
// is hit at most once a day per stat.

const DUNE_API = 'https://api.dune.com/api/v1/query';
const ONE_DAY = 60 * 60 * 24;

// "NEAR Intents - All-time Volume" — one row per day with a running total.
const VOLUME_QUERY_ID = 5179085;
// "Total generated fees" — single row with all-time fees.
const FEES_QUERY_ID = 6162606;

async function getLatestValue(queryId: number, column: string, sortBy?: string): Promise<number | null> {
  const apiKey = process.env.DUNE_API_KEY;
  if (!apiKey) return null;

  const params = new URLSearchParams({ limit: '1', columns: column });
  if (sortBy) params.set('sort_by', sortBy);

  try {
    const res = await fetch(`${DUNE_API}/${queryId}/results?${params}`, {
      headers: { 'X-Dune-API-Key': apiKey },
      next: { revalidate: ONE_DAY },
    });
    if (!res.ok) return null;
    const json = await res.json();
    const value = Number(json?.result?.rows?.[0]?.[column]);
    return Number.isFinite(value) && value > 0 ? value : null;
  } catch {
    return null;
  }
}

export function getAllTimeVolumeUsd(): Promise<number | null> {
  return getLatestValue(VOLUME_QUERY_ID, 'cumulative_volume_usd', 'date_at desc');
}

export function getTotalFeesUsd(): Promise<number | null> {
  return getLatestValue(FEES_QUERY_ID, 'fees');
}
