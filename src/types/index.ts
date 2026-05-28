export interface GainBucket {
  profits: number;
  losses: number;
}

export interface CapitalGainsData {
  stcg: GainBucket;
  ltcg: GainBucket;
}

export interface TermGain {
  gain: number;
  balance: number;
}

export interface Holding {
  id: string;
  coin: string;
  coinName: string;
  logo: string;
  totalHoldings: number;
  averageBuyPrice: number;
  currentPrice: number;
  stcg: TermGain;
  ltcg: TermGain;
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';
