export interface Transaction {
  id: string;
  type: 'Payment' | 'Credit';
  amount: number;
  name: string;
  description: string;
  date: string; // ISO date string
  pending?: boolean;
  authorizedUser?: string;
  icon: string; // FontAwesome icon name
}

export interface Card {
  balance: number;
  limit: number;
}

export interface AppData {
  card: Card;
  transactions: Transaction[];
}

export interface Season {
  name: string;
  startMonth: number;
  startDay: number;
  endMonth: number;
  endDay: number;
}

export interface PointsHistory {
  [date: string]: number;
}