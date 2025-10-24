import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { AppData, Transaction } from '../utils/types';
import CardBalanceBlock from '../components/CardBalanceBlock';
import NoPaymentDueBlock from '../components/NoPaymentDueBlock';
import DailyPointsBlock from '../components/DailyPointsBlock';
import TransactionItem from '../components/TransactionItem';

export default function TransactionsList() {
  const [data, setData] = useState<AppData | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Load data from JSON file
    fetch('/src/data/transactions.json')
      .then(response => response.json())
      .then((appData: AppData) => {
        setData(appData);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading data:', error);
        setLoading(false);
      });
  }, []);

  const handleTransactionClick = (transaction: Transaction) => {
    navigate(`/transaction/${transaction.id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error loading data</p>
        </div>
      </div>
    );
  }

  // Get the latest 10 transactions
  const latestTransactions = data.transactions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-mobile mx-auto bg-white min-h-screen">

        {/* Content */}
        <div className="p-4">
          {/* Top Grid Layout */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {/* Left Column */}
            <div className="space-y-3">
              {/* Card Balance */}
              <CardBalanceBlock card={data.card} />
              
              {/* Daily Points */}
              <DailyPointsBlock />
            </div>
            
            {/* Right Column - spans 2 rows */}
            <div className="flex">
              {/* No Payment Due */}
              <NoPaymentDueBlock />
            </div>
          </div>
          
          {/* Latest Transactions */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Latest Transactions
            </h2>
            <div className="bg-white rounded-lg overflow-hidden border border-gray-200">
              {latestTransactions.map((transaction, index) => (
                <TransactionItem
                  key={transaction.id}
                  transaction={transaction}
                  onClick={handleTransactionClick}
                  isLast={index === latestTransactions.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
