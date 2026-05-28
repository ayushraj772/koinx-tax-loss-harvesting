import { useState } from 'react';

export function Header() {
  const [showImportant, setShowImportant] = useState(false);

  return (
    <header className="mb-6">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold text-white md:text-3xl">Tax Optimisation</h1>
        <a
          href="#how-it-works"
          className="text-sm font-medium text-koinx-blue hover:underline"
        >
          How it works?
        </a>
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => setShowImportant((v) => !v)}
          className="flex w-full items-center justify-between rounded-lg border border-koinx-border bg-[#121a2b] px-4 py-3 text-left text-sm text-white transition hover:border-koinx-blue/50"
          aria-expanded={showImportant}
          aria-controls="important-panel"
        >
          <span className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-koinx-blue/20 text-xs text-koinx-blue">
              i
            </span>
            Important
          </span>
          <svg
            className={`h-4 w-4 text-koinx-muted transition-transform ${showImportant ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showImportant && (
          <div
            id="important-panel"
            className="absolute left-0 right-0 z-20 mt-2 rounded-lg border border-koinx-border bg-white p-4 text-sm text-gray-800 shadow-xl md:left-4 md:right-auto md:max-w-md"
          >
            <ul className="list-disc space-y-2 pl-4">
              <li>See your capital gains for FY 2024-25 in the left card</li>
              <li>Check boxes for assets you plan on selling to reduce your tax liability</li>
              <li>Instantly see your updated tax liability in the right card</li>
              <li>
                Pro tip: Experiment with different combinations of your holdings to optimize
                your tax liability
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
