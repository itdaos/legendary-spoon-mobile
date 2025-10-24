# Wallet App - Mobile Dashboard

A mobile-first wallet application built with React, TypeScript, and Tailwind CSS.

## Features

- **Card Balance Display**: Shows current balance, limit ($1500), and available credit
- **Daily Points System**: Calculates points based on seasonal day progression
- **Transaction List**: Displays latest 10 transactions with icons and details
- **Transaction Details**: Detailed view of individual transactions
- **Mobile-First Design**: Optimized for mobile devices (max-width: 428px)

## Tech Stack

- **React 19** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **FontAwesome** for icons
- **Vite** for build tooling

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── CardBalanceBlock.tsx
│   ├── NoPaymentDueBlock.tsx
│   ├── DailyPointsBlock.tsx
│   └── TransactionItem.tsx
├── pages/               # Page components
│   ├── TransactionsList.tsx
│   └── TransactionDetail.tsx
├── utils/               # Utility functions
│   ├── types.ts
│   ├── pointsCalculator.ts
│   ├── dateFormatter.ts
│   └── helpers.ts
├── data/                # JSON data
│   └── transactions.json
└── App.tsx              # Main app with routing
```

## Key Features

### Daily Points Calculation
- Points depend on the current day of the season
- Day 1 of season = 2 points
- Day 2 of season = 3 points  
- Day 3+: 100% of (day-2) + 60% of (day-1)
- Points are rounded and displayed in "K" format if > 1000

### Transaction Display
- **Payment transactions**: Show with "+" prefix (green)
- **Credit transactions**: Show with "-" prefix (red)
- **Pending status**: Yellow badge for pending transactions
- **Authorized users**: Shows who performed the transaction
- **Date formatting**: Last 7 days show day name, older show date

### Mobile Design
- Maximum width of 428px (iPhone 14 Pro Max width)
- Touch-friendly interface
- Optimized for mobile scrolling
- Card-based layout with shadows and rounded corners

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Data Structure

The app loads transaction data from `src/data/transactions.json`:

```json
{
  "card": {
    "balance": 1250.75,
    "limit": 1500
  },
  "transactions": [
    {
      "id": "1",
      "type": "Credit",
      "amount": -89.50,
      "name": "IKEA",
      "description": "Furniture purchase",
      "date": "2024-01-15T10:30:00Z",
      "pending": true,
      "authorizedUser": "John Smith",
      "icon": "faHome"
    }
  ]
}
```

## Navigation

- `/` - Transactions List (main dashboard)
- `/transaction/:id` - Transaction Detail view

## Styling

The app uses Tailwind CSS with a mobile-first approach:
- Custom mobile breakpoint at 428px
- Card-based design with shadows
- Color-coded transaction types
- Responsive typography and spacing