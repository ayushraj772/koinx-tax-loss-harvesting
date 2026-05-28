import type { CapitalGainsData } from '../types';
import { netGain, realisedCapitalGains } from '../utils/capitalGains';
import { formatCurrency } from '../utils/format';

interface CapitalGainsCardProps {
  title: string;
  data: CapitalGainsData;
  variant: 'pre' | 'post';
  footerLabel: string;
}

function Row({
  label,
  stValue,
  ltValue,
  highlight,
}: {
  label: string;
  stValue: string;
  ltValue: string;
  highlight?: boolean;
}) {
  return (
    <tr className={highlight ? 'font-medium text-white' : 'text-koinx-muted'}>
      <td className="py-2.5 pr-4 text-sm">{label}</td>
      <td className="py-2.5 px-2 text-right text-sm tabular-nums">{stValue}</td>
      <td className="py-2.5 pl-2 text-right text-sm tabular-nums">{ltValue}</td>
    </tr>
  );
}

export function CapitalGainsCard({
  title,
  data,
  variant,
  footerLabel,
}: CapitalGainsCardProps) {
  const stNet = netGain(data.stcg);
  const ltNet = netGain(data.ltcg);
  const realised = realisedCapitalGains(data);

  const isPost = variant === 'post';
  const cardClass = isPost
    ? 'bg-koinx-blue border-koinx-blue'
    : 'bg-koinx-card border-koinx-border';

  return (
    <article
      className={`flex flex-1 flex-col rounded-xl border p-5 transition-all duration-300 ${cardClass}`}
    >
      <h2 className="mb-4 text-base font-semibold text-white">{title}</h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[280px]">
          <thead>
            <tr className="text-xs text-koinx-muted">
              <th className="pb-2 text-left font-medium" />
              <th className="pb-2 px-2 text-right font-medium">Short-term</th>
              <th className="pb-2 pl-2 text-right font-medium">Long-term</th>
            </tr>
          </thead>
          <tbody>
            <Row
              label="Profits"
              stValue={formatCurrency(data.stcg.profits)}
              ltValue={formatCurrency(data.ltcg.profits)}
            />
            <Row
              label="Losses"
              stValue={formatCurrency(data.stcg.losses)}
              ltValue={formatCurrency(data.ltcg.losses)}
            />
            <Row
              label="Net Capital Gains"
              stValue={formatCurrency(stNet)}
              ltValue={formatCurrency(ltNet)}
              highlight
            />
          </tbody>
        </table>
      </div>

      <div className="mt-auto border-t border-white/10 pt-4">
        <p className="text-xs text-white/70">{footerLabel}</p>
        <p className="mt-1 text-xl font-bold text-white tabular-nums md:text-2xl">
          {formatCurrency(realised)}
        </p>
      </div>
    </article>
  );
}
