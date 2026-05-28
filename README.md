# KoinX Tax Loss Harvesting Tool

A responsive React application that simulates **tax loss harvesting** for cryptocurrency holdings. Compare pre- and post-harvesting capital gains, select holdings to sell, and see estimated tax savings in real time.

## Live Demo

> Deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com) and add your link here after deployment.

## Screenshots

> Add screenshots of the running app here (Pre/Post harvesting cards + Holdings table).

## Setup Instructions

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
# Clone the repository
git clone https://github.com/ayushraj772/koinx-tax-loss-harvesting.git
cd koinx-tax-loss-harvesting

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Features

- **Pre Harvesting card** — displays capital gains from the Capital Gains API
- **After Harvesting card** — updates in real time when holdings are selected/deselected
- **Holdings table** — sortable list with row selection, select-all, and “View all”
- **Tax savings banner** — shown when pre-harvesting realised gains > post-harvesting
- **Loading & error states** for mock API calls
- **Mobile responsive** layout
- **Context API** for state management

## Project Structure

```
src/
├── api/           # Mock Holdings & Capital Gains APIs
├── components/    # UI components
├── context/       # React Context (state management)
├── types/         # TypeScript interfaces
└── utils/         # Capital gains logic & formatting
```

## Business Logic

### Net & Realised Capital Gains

```
Net Short Term  = stcg.profits - stcg.losses
Net Long Term   = ltcg.profits - ltcg.losses
Realised Gains  = Net Short Term + Net Long Term
```

### After Harvesting (per selected holding)

- If `gain > 0` → add to **profits**
- If `gain < 0` → add absolute value to **losses**

### Tax Savings Message

Displayed only when:

```
Pre-harvesting realised gains > Post-harvesting realised gains
```

Estimated savings: `(pre - post) × 30%` (assumed tax rate).

## Assumptions

1. **Mock APIs** use `setTimeout` (~800ms) to simulate network latency.
2. **Tax rate** of 30% is used for the “You’re going to save ₹X” message.
3. **Currency**: USD for holdings/card values; INR (₹) for the savings banner per assignment spec.
4. **Amount to Sell** equals `totalHoldings` when a row is checked (full position sell).
5. Coin logos are loaded from CoinGecko CDN with a fallback avatar on error.
6. Selecting **ETH** (loss position) or **SOL** (mixed ST/LT) demonstrates harvesting scenarios from the assignment examples.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- React Context API

## Author

Ayush Raj — [GitHub](https://github.com/ayushraj772)
