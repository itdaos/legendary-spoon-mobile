import type { Transaction } from '../utils/types';
import { formatTransactionDate, formatTransactionTime } from '../utils/dateFormatter';
import { formatCurrency } from '../utils/helpers';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { getIconFromName } from '../utils/helpers';
import { 
  faHome, faCreditCard, faShoppingCart, faPlay, faGasPump, 
  faGift, faShoppingBag, faCoffee, faMusic, faCar, faBank, faMobile 
} from '@fortawesome/free-solid-svg-icons';

interface TransactionItemProps {
  transaction: Transaction;
  onClick: (transaction: Transaction) => void;
  isLast?: boolean;
}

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

export default function TransactionItem({ transaction, onClick, isLast = false }: TransactionItemProps) {
  const icon = iconMap[transaction.icon] || faCreditCard;
  const bgColor = transaction.type === 'Payment' ? 'bg-green-600' : 'bg-blue-600';
  
  return (
    <div 
      className={`p-4 cursor-pointer bg-white ${
        isLast ? '' : 'border-b border-gray-200'
      }`}
      onClick={() => onClick(transaction)}
    >
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
          <FontAwesomeIcon 
            icon={icon} 
            className="text-gray-500 text-base" 
          />
        </div>
        
        {/* Transaction details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="text-base font-medium text-gray-900 truncate m-0">
                  {transaction.name}
                </h4>
                {transaction.pending && (
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
                    Pending
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500 truncate mt-0.5">
                {transaction.description}
              </p>
            </div>
            
            {/* Amount */}
            <div className="text-right ml-2">
              <div className={`text-base font-semibold ${
                transaction.type === 'Payment' ? 'text-green-600' : 'text-red-600'
              }`}>
                {formatCurrency(transaction.amount)}
              </div>
            </div>
          </div>
          
          {/* Date and authorized user */}
          <div className="flex items-center justify-between mt-1.5">
            <div className="text-xs text-gray-500">
              {transaction.authorizedUser && (
                <span className="mr-2">{transaction.authorizedUser} -</span>
              )}
              <span>{formatTransactionDate(transaction.date)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
