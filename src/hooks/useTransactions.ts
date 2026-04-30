import { useState, useCallback } from 'react';
import type { Transaction, Balance } from '../types/transaction';
import { transactionApi } from '../api/transaction';

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [balance, setBalance] = useState<Balance | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await transactionApi.getAllTransactions();
      setTransactions(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchBalance = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await transactionApi.getBalance();
      setBalance(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to fetch balance');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchIncome = useCallback(async () => {
    setLoading(true);
    setError(null);
    try{
        const response = await transactionApi.getIncome();
        setTransactions(response.data);
    } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to fetch income');
    } finally {
        setLoading(false);
    }
  }, []);

  const fetchExpense = useCallback(async () => {
    setLoading(true);
    setError(null);
    try{
        const response = await transactionApi.getExpense();
        setTransactions(response.data);
    } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to fetch expense');
    } finally {        setLoading(false);
    }  }, []);  


  return {
    transactions,
    balance,
    loading,
    error,
    fetchTransactions,
    fetchBalance,
    fetchIncome,
    fetchExpense
  };
}