import { CapitalGainsSection } from './components/CapitalGainsSection';
import { ErrorState } from './components/ErrorState';
import { Header } from './components/Header';
import { HoldingsTable } from './components/HoldingsTable';
import { Loader } from './components/Loader';
import { SavingsBanner } from './components/SavingsBanner';
import { TaxHarvestProvider, useTaxHarvest } from './context/TaxHarvestContext';

function TaxOptimisationPage() {
  const { loadingState, error, retry } = useTaxHarvest();

  return (
    <div className="min-h-screen bg-koinx-bg px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto max-w-7xl">
        <Header />

        {loadingState === 'loading' && (
          <Loader label="Loading capital gains and holdings..." />
        )}

        {loadingState === 'error' && error && (
          <ErrorState message={error} onRetry={retry} />
        )}

        {loadingState === 'success' && (
          <>
            <SavingsBanner />
            <CapitalGainsSection />
            <HoldingsTable />
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <TaxHarvestProvider>
      <TaxOptimisationPage />
    </TaxHarvestProvider>
  );
}
