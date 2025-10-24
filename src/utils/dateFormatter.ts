export function formatTransactionDate(dateString: string): string {
  const transactionDate = new Date(dateString);
  const now = new Date();
  
  // Calculate the difference in days
  const diffTime = now.getTime() - transactionDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  // If within the last 7 days, show day name
  if (diffDays <= 7) {
    return transactionDate.toLocaleDateString('en-US', { weekday: 'long' });
  }
  
  // For older entries, show the date
  return transactionDate.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: transactionDate.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
  });
}

export function formatTransactionTime(dateString: string): string {
  const transactionDate = new Date(dateString);
  return transactionDate.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
}

export function isToday(dateString: string): boolean {
  const transactionDate = new Date(dateString);
  const today = new Date();
  
  return transactionDate.toDateString() === today.toDateString();
}

export function isYesterday(dateString: string): boolean {
  const transactionDate = new Date(dateString);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  
  return transactionDate.toDateString() === yesterday.toDateString();
}
