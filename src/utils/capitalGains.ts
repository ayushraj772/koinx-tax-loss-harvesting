import type { CapitalGainsData, GainBucket, Holding } from '../types';

export function netGain(bucket: GainBucket): number {
  return bucket.profits - bucket.losses;
}

export function realisedCapitalGains(data: CapitalGainsData): number {
  return netGain(data.stcg) + netGain(data.ltcg);
}

function addGainToBucket(bucket: GainBucket, gain: number): GainBucket {
  if (gain > 0) {
    return { profits: bucket.profits + gain, losses: bucket.losses };
  }
  if (gain < 0) {
    return { profits: bucket.profits, losses: bucket.losses + Math.abs(gain) };
  }
  return bucket;
}

export function computeAfterHarvesting(
  base: CapitalGainsData,
  selectedHoldings: Holding[],
): CapitalGainsData {
  return selectedHoldings.reduce(
    (acc, holding) => ({
      stcg: addGainToBucket(acc.stcg, holding.stcg.gain),
      ltcg: addGainToBucket(acc.ltcg, holding.ltcg.gain),
    }),
    {
      stcg: { ...base.stcg },
      ltcg: { ...base.ltcg },
    },
  );
}

/** Estimated tax savings at 30% on reduced realised gains (per assignment examples). */
export function estimateTaxSavings(preRealised: number, postRealised: number): number {
  const reduction = preRealised - postRealised;
  if (reduction <= 0) return 0;
  return reduction * 0.3;
}
