import { apiClient } from './client.ts';
import type { Transaction, Balance, CreateTransactionRequest } from '../types/transaction';

export const transactionApi = {
  getIncome: () =>
    apiClient.get<Transaction[]>('/transactions/transaction/type/INCOME'),

  getExpense: () =>
    apiClient.get<Transaction[]>('/transactions/transaction/type/EXPENSE'),

  getAllTransactions: () =>
    apiClient.get<Transaction[]>('/transactions/transaction/all'),

  getBalance: () =>
    apiClient.get<Balance>('/transactions/transaction/balance'),

  createTransaction: (data: CreateTransactionRequest) =>
    apiClient.post<Transaction>('/transactions/transaction/add', data),

  deleteTransaction: (id: string) =>
    apiClient.delete(`/transactions/transaction/${id}`),

  updateTransaction: (id: string, data: Partial<CreateTransactionRequest>) =>
    apiClient.put<Transaction>(`/transactions/transaction/${id}`, data),
};