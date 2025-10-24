import type { Card } from '../utils/types';

interface CardBalanceBlockProps {
  card: Card;
}

export default function CardBalanceBlock({ card }: CardBalanceBlockProps) {
  const available = card.limit - card.balance;

  return (
    <div className="bg-white rounded-lg p-3 border border-gray-200">
      <div className="text-left">
        <h2 className="text-sm font-semibold text-gray-500 mb-0">
          Card Balance
        </h2>
        <div className="text-2xl font-bold text-gray-900 mb-1">
          ${card.balance.toFixed(2)}
        </div>
        <div className="text-sm text-gray-500">
          ${available.toFixed(2)} available
        </div>
      </div>
    </div>
  );
}
