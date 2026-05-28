import { useTaxHarvest } from '../context/TaxHarvestContext';
import { CapitalGainsCard } from './CapitalGainsCard';

export function CapitalGainsSection() {
  const { capitalGains, afterHarvesting } = useTaxHarvest();

  if (!capitalGains || !afterHarvesting) return null;

  return (
    <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
      <CapitalGainsCard
        title="Pre Harvesting"
        data={capitalGains}
        variant="pre"
        footerLabel="Realised Capital Gains"
      />
      <CapitalGainsCard
        title="After Harvesting"
        data={afterHarvesting}
        variant="post"
        footerLabel="Effective Capital Gains"
      />
    </div>
  );
}
