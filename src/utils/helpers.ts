export function formatCurrency(amount: number): string {
  const isPositive = amount >= 0;
  const absAmount = Math.abs(amount);
  
  return `${isPositive ? '+' : '-'}$${absAmount.toFixed(2)}`;
}

export function getRandomColor(): string {
  const colors = [
    'bg-red-600',
    'bg-blue-600', 
    'bg-green-600',
    'bg-purple-600',
    'bg-orange-600',
    'bg-pink-600',
    'bg-indigo-600',
    'bg-teal-600'
  ];
  
  return colors[Math.floor(Math.random() * colors.length)];
}

export function getIconFromName(iconName: string): string {
  // Map icon names to FontAwesome icon classes
  const iconMap: { [key: string]: string } = {
    'faHome': 'fa-home',
    'faCreditCard': 'fa-credit-card',
    'faShoppingCart': 'fa-shopping-cart',
    'faPlay': 'fa-play',
    'faGasPump': 'fa-gas-pump',
    'faGift': 'fa-gift',
    'faShoppingBag': 'fa-shopping-bag',
    'faCoffee': 'fa-coffee',
    'faMusic': 'fa-music',
    'faCar': 'fa-car',
    'faBank': 'fa-bank',
    'faMobile': 'fa-mobile'
  };
  
  return iconMap[iconName] || 'fa-receipt';
}
