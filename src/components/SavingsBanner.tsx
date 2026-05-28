import { formatCurrency } from '../utils/format';
import { useTaxHarvest } from '../context/TaxHarvestContext';

export function SavingsBanner() {
  const { showSavings, taxSavings } = useTaxHarvest();

  if (!showSavings) return null;

  return (
    <div
      className="mb-6 rounded-lg border border-koinx-green/30 bg-koinx-green/10 px-4 py-3 text-center text-sm font-medium text-koinx-green transition-all"
      role="status"
    >
      You&apos;re going to save {formatCurrency(taxSavings, 'INR')}
    </div>
  );
}
