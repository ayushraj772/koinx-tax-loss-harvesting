import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { fetchCapitalGains, fetchHoldings } from '../api/mockApi';
import type { CapitalGainsData, Holding, LoadingState } from '../types';
import {
  computeAfterHarvesting,
  estimateTaxSavings,
  realisedCapitalGains,
} from '../utils/capitalGains';

interface TaxHarvestContextValue {
  capitalGains: CapitalGainsData | null;
  holdings: Holding[];
  selectedIds: Set<string>;
  loadingState: LoadingState;
  error: string | null;
  afterHarvesting: CapitalGainsData | null;
  preRealised: number;
  postRealised: number;
  taxSavings: number;
  showSavings: boolean;
  toggleHolding: (id: string) => void;
  toggleAll: () => void;
  isAllSelected: boolean;
  isSomeSelected: boolean;
  retry: () => void;
}

const TaxHarvestContext = createContext<TaxHarvestContextValue | null>(null);

export function TaxHarvestProvider({ children }: { children: ReactNode }) {
  const [capitalGains, setCapitalGains] = useState<CapitalGainsData | null>(null);
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [loadingState, setLoadingState] = useState<LoadingState>('loading');
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoadingState('loading');
    setError(null);
    try {
      const [gains, holdingsList] = await Promise.all([
        fetchCapitalGains(),
        fetchHoldings(),
      ]);
      setCapitalGains(gains);
      setHoldings(holdingsList);
      setSelectedIds(new Set());
      setLoadingState('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setLoadingState('error');
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const selectedHoldings = useMemo(
    () => holdings.filter((h) => selectedIds.has(h.id)),
    [holdings, selectedIds],
  );

  const afterHarvesting = useMemo(() => {
    if (!capitalGains) return null;
    return computeAfterHarvesting(capitalGains, selectedHoldings);
  }, [capitalGains, selectedHoldings]);

  const preRealised = capitalGains ? realisedCapitalGains(capitalGains) : 0;
  const postRealised = afterHarvesting ? realisedCapitalGains(afterHarvesting) : 0;
  const taxSavings = estimateTaxSavings(preRealised, postRealised);
  const showSavings = preRealised > postRealised && selectedIds.size > 0;

  const toggleHolding = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const isAllSelected = holdings.length > 0 && selectedIds.size === holdings.length;
  const isSomeSelected = selectedIds.size > 0 && !isAllSelected;

  const toggleAll = useCallback(() => {
    setSelectedIds((prev) => {
      if (prev.size === holdings.length) return new Set();
      return new Set(holdings.map((h) => h.id));
    });
  }, [holdings]);

  const value: TaxHarvestContextValue = {
    capitalGains,
    holdings,
    selectedIds,
    loadingState,
    error,
    afterHarvesting,
    preRealised,
    postRealised,
    taxSavings,
    showSavings,
    toggleHolding,
    toggleAll,
    isAllSelected,
    isSomeSelected,
    retry: loadData,
  };

  return (
    <TaxHarvestContext.Provider value={value}>{children}</TaxHarvestContext.Provider>
  );
}

export function useTaxHarvest(): TaxHarvestContextValue {
  const ctx = useContext(TaxHarvestContext);
  if (!ctx) {
    throw new Error('useTaxHarvest must be used within TaxHarvestProvider');
  }
  return ctx;
}
