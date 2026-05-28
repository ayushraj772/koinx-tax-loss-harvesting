import { useState } from 'react';
import type { Holding } from '../types';
import { useTaxHarvest } from '../context/TaxHarvestContext';
import { formatCurrency, formatPrice, formatQuantity } from '../utils/format';

const INITIAL_VISIBLE = 3;

function GainCell({ gain, balance }: { gain: number; balance: number }) {
  const isPositive = gain >= 0;
  return (
    <div className="text-right">
      <p
        className={`text-sm font-medium tabular-nums ${isPositive ? 'text-koinx-green' : 'text-koinx-red'}`}
      >
        {formatCurrency(gain)}
      </p>
      <p className="text-xs text-koinx-muted tabular-nums">{formatQuantity(balance)}</p>
    </div>
  );
}

function HoldingRow({
  holding,
  isSelected,
  onToggle,
}: {
  holding: Holding;
  isSelected: boolean;
  onToggle: () => void;
}) {
  return (
    <tr
      className={`border-t border-koinx-border transition-colors ${
        isSelected ? 'bg-koinx-blue/10' : 'hover:bg-white/5'
      }`}
    >
      <td className="py-4 pl-4">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onToggle}
          className="h-4 w-4 cursor-pointer rounded border-koinx-border bg-koinx-bg text-koinx-blue focus:ring-koinx-blue"
          aria-label={`Select ${holding.coinName}`}
        />
      </td>
      <td className="py-4">
        <div className="flex items-center gap-3">
          <img
            src={holding.logo}
            alt=""
            className="h-8 w-8 rounded-full bg-koinx-card object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                `https://ui-avatars.com/api/?name=${holding.coin}&background=1a1f2e&color=fff`;
            }}
          />
          <div>
            <p className="text-sm font-medium text-white">{holding.coinName}</p>
            <p className="text-xs text-koinx-muted">{holding.coin}</p>
          </div>
        </div>
      </td>
      <td className="py-4 text-right">
        <p className="text-sm text-white tabular-nums">{formatQuantity(holding.totalHoldings)}</p>
        <p className="text-xs text-koinx-muted">
          Avg {formatPrice(holding.averageBuyPrice)}
        </p>
      </td>
      <td className="py-4 text-right text-sm text-white tabular-nums">
        {formatPrice(holding.currentPrice)}
      </td>
      <td className="py-4 pr-2">
        <GainCell gain={holding.stcg.gain} balance={holding.stcg.balance} />
      </td>
      <td className="py-4 pr-2">
        <GainCell gain={holding.ltcg.gain} balance={holding.ltcg.balance} />
      </td>
      <td className="py-4 pr-4 text-right text-sm text-white tabular-nums">
        {isSelected ? formatQuantity(holding.totalHoldings) : '—'}
      </td>
    </tr>
  );
}

export function HoldingsTable() {
  const {
    holdings,
    selectedIds,
    toggleHolding,
    toggleAll,
    isAllSelected,
    isSomeSelected,
  } = useTaxHarvest();
  const [showAll, setShowAll] = useState(false);

  const visibleHoldings = showAll ? holdings : holdings.slice(0, INITIAL_VISIBLE);
  const hasMore = holdings.length > INITIAL_VISIBLE;

  return (
    <section className="rounded-xl border border-koinx-border bg-koinx-card">
      <div className="flex items-center justify-between border-b border-koinx-border px-4 py-4">
        <h2 className="text-lg font-semibold text-white">Holdings</h2>
        {hasMore && (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="text-sm font-medium text-koinx-blue hover:underline"
          >
            {showAll ? 'Show less' : 'View all'}
          </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="text-left text-xs text-koinx-muted">
              <th className="py-3 pl-4">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = isSomeSelected;
                  }}
                  onChange={toggleAll}
                  className="h-4 w-4 cursor-pointer rounded border-koinx-border bg-koinx-bg text-koinx-blue focus:ring-koinx-blue"
                  aria-label="Select all holdings"
                />
              </th>
              <th className="py-3 font-medium">Asset</th>
              <th className="py-3 text-right font-medium">Holdings / Avg Buy</th>
              <th className="py-3 text-right font-medium">Current Price</th>
              <th className="py-3 text-right font-medium">Short-Term</th>
              <th className="py-3 text-right font-medium">Long-Term</th>
              <th className="py-3 pr-4 text-right font-medium">Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {visibleHoldings.map((holding) => (
              <HoldingRow
                key={holding.id}
                holding={holding}
                isSelected={selectedIds.has(holding.id)}
                onToggle={() => toggleHolding(holding.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
