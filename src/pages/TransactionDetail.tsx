import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { AppData, Transaction } from '../utils/types';
import { formatTransactionDate, formatTransactionTime } from '../utils/dateFormatter';
import { formatCurrency } from '../utils/helpers';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHome, faCreditCard, faShoppingCart, faPlay, faGasPump, 
  faGift, faShoppingBag, faCoffee, faMusic, faCar, faBank, faMobile,
  faArrowLeft
} from '@fortawesome/free-solid-svg-icons';

const iconMap: { [key: string]: any } = {
  'faHome': faHome,
  'faCreditCard': faCreditCard,
  'faShoppingCart': faShoppingCart,
  'faPlay': faPlay,
  'faGasPump': faGasPump,
  'faGift': faGift,
  'faShoppingBag': faShoppingBag,
  'faCoffee': faCoffee,
  'faMusic': faMusic,
  'faCar': faCar,
  'faBank': faBank,
  'faMobile': faMobile
};

export default function TransactionDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<AppData | null>(null);
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load data from JSON file
    fetch('/src/data/transactions.json')
      .then(response => response.json())
      .then((appData: AppData) => {
        setData(appData);
        const foundTransaction = appData.transactions.find(t => t.id === id);
        setTransaction(foundTransaction || null);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading data:', error);
        setLoading(false);
      });
  }, [id]);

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

  if (!transaction) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Transaction not found</p>
          <button 
            onClick={() => navigate('/')}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const icon = iconMap[transaction.icon] || faCreditCard;
  const bgColor = transaction.type === 'Payment' ? 'bg-green-600' : 'bg-blue-600';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-mobile mx-auto bg-white min-h-screen">
        {/* Header with Back Arrow */}
        <div className="px-4 py-3">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Transaction Header - Amount, Description, Date */}
          <div className="bg-white rounded-lg p-6 mb-4 text-center">
            <div className={`text-3xl font-bold mb-2 ${
              transaction.type === 'Payment' ? 'text-green-600' : 'text-red-600'
            }`}>
              {formatCurrency(transaction.amount)}
            </div>
            <p className="text-gray-600 mb-2">{transaction.description}</p>
            <p className="text-sm text-gray-500">{formatTransactionDate(transaction.date)}</p>
          </div>

          {/* Transaction Details Card */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            {/* Status Section */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-gray-600">Status</span>
                <span className={`text-sm font-medium ${
                  transaction.pending ? 'text-yellow-600' : 'text-green-600'
                }`}>
                  {transaction.pending ? 'Pending' : 'Approved'}
                </span>
              </div>
            </div>

            {/* Total Section */}
            <div className="p-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-gray-600">Total</span>
                <span className={`text-lg font-semibold ${
                  transaction.type === 'Payment' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {formatCurrency(transaction.amount)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
