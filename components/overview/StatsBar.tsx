import { ExternalLink } from 'lucide-react';
import { getAllTimeVolumeUsd, getTotalFeesUsd } from '@/lib/dune';
import { ALL_TIME_VOLUME_LABEL, CHAIN_COUNT_FALLBACK, TOTAL_FEES_LABEL, formatVolume } from '@/lib/formatVolume';

// chainCount = verified chains in Airtable (same list as the Supported Chains grid).
export default async function StatsBar({ chainCount = CHAIN_COUNT_FALLBACK }: { chainCount?: number }) {
  const [volumeUsd, totalFeesUsd] = await Promise.all([
    getAllTimeVolumeUsd(),
    getTotalFeesUsd(),
  ]);

  const items = [
    {
      label: 'Swap Volume',
      value: volumeUsd != null ? formatVolume(volumeUsd) : ALL_TIME_VOLUME_LABEL,
      href: 'https://dune.com/near/near-intents',
    },
    {
      label: 'Fees Generated',
      value: totalFeesUsd != null ? formatVolume(totalFeesUsd) : TOTAL_FEES_LABEL,
      href: 'https://dune.com/near/near-intents',
    },
    {
      label: 'Chains Supported',
      value: String(chainCount),
      href: 'https://docs.near-intents.org/resources/chain-support',
    },
  ];

  return (
    <div className="border-t border-white/10 border-b border-b-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-10 sm:px-6 sm:grid-cols-3 lg:px-8">
        {items.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block text-center transition-opacity hover:opacity-80"
          >
            <div className="text-2xl font-bold text-[#fb4d01] sm:text-3xl">{s.value}</div>
            <div className="mt-1 flex items-center justify-center gap-1 text-sm text-white/40">
              {s.label}
              <ExternalLink size={12} className="shrink-0 text-white/30 group-hover:text-[#fb4d01]" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
