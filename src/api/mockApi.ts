import type { CapitalGainsData, Holding } from '../types';

const MOCK_DELAY_MS = 800;

function delay<T>(data: T, ms = MOCK_DELAY_MS): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), ms);
  });
}

const capitalGainsData: CapitalGainsData = {
  stcg: { profits: 4049.48, losses: 32127.03 },
  ltcg: { profits: 0, losses: 0 },
};

const holdingsData: Holding[] = [
  {
    id: 'wbtc',
    coin: 'WBTC',
    coinName: 'Wrapped Bitcoin',
    logo: 'https://assets.coingecko.com/coins/images/7598/small/wrapped_bitcoin_wbtc.png',
    totalHoldings: 2218.81,
    averageBuyPrice: 92980.19,
    currentPrice: 104390,
    stcg: { gain: 25_310_000, balance: 2218.81 },
    ltcg: { gain: 0, balance: 0 },
  },
  {
    id: 'btc',
    coin: 'BTC',
    coinName: 'Bitcoin',
    logo: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png',
    totalHoldings: 1184.12,
    averageBuyPrice: 93072.64,
    currentPrice: 104250,
    stcg: { gain: 13_240_000, balance: 1184.12 },
    ltcg: { gain: 0, balance: 0 },
  },
  {
    id: 'eth',
    coin: 'ETH',
    coinName: 'Ethereum',
    logo: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png',
    totalHoldings: 20028.05,
    averageBuyPrice: 3367.78,
    currentPrice: 2531.06,
    stcg: { gain: -16_760_000, balance: 20028.05 },
    ltcg: { gain: 0, balance: 0 },
  },
  {
    id: 'sol',
    coin: 'SOL',
    coinName: 'Solana',
    logo: 'https://assets.coingecko.com/coins/images/4128/small/solana.png',
    totalHoldings: 45000,
    averageBuyPrice: 120,
    currentPrice: 145,
    stcg: { gain: 500, balance: 10000 },
    ltcg: { gain: -1000, balance: 35000 },
  },
];

export async function fetchCapitalGains(simulateError = false): Promise<CapitalGainsData> {
  if (simulateError) {
    return delay(null as unknown as CapitalGainsData, 400).then(() => {
      throw new Error('Failed to load capital gains data');
    });
  }
  return delay({ ...capitalGainsData });
}

export async function fetchHoldings(simulateError = false): Promise<Holding[]> {
  if (simulateError) {
    return delay(null as unknown as Holding[], 400).then(() => {
      throw new Error('Failed to load holdings data');
    });
  }
  return delay(holdingsData.map((h) => ({ ...h })));
}
