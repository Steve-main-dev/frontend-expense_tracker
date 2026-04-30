export type TransactionType = 'INCOME' | 'EXPENSE';
export type CategoryType = 
  | 'FOOD'
  | 'TRANSPORT'
  | 'BILLS'
  | 'ENTERTAINMENT'
  | 'HEALTH'
  | 'EDUCATION'
  | 'SHOPPING'
  | 'OTHER';

export interface Transaction {
  id: string;
  type: TransactionType;
  category: CategoryType;
  amount: number;
  description?: string;
  date: string;
  userId: string;
}

export interface Balance {
  balance: number;
  income: number;
  expense: number;
}

export interface CreateTransactionRequest {
  type: TransactionType;
  category: CategoryType;
  amount: number;
  description?: string;
}