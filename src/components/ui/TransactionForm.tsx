import { useState, type FormEvent } from 'react';
import type { TransactionType, CategoryType, CreateTransactionRequest } from '../../types/transaction';
import { transactionApi } from '../../api/transaction';

interface TransactionFormProps {
  onAddTransaction?: () => Promise<void> | void;
}

const incomeCategories: CategoryType[] = ['OTHER', 'EDUCATION'];
const expenseCategories: CategoryType[] = [
  'FOOD',
  'TRANSPORT',
  'BILLS',
  'ENTERTAINMENT',
  'HEALTH',
  'EDUCATION',
  'SHOPPING',
  'OTHER',
];

const categoryLabels: Record<CategoryType, string> = {
  FOOD: 'Food',
  TRANSPORT: 'Transport',
  BILLS: 'Bills',
  ENTERTAINMENT: 'Entertainment',
  HEALTH: 'Health',
  EDUCATION: 'Education',
  SHOPPING: 'Shopping',
  OTHER: 'Other',
};

export default function TransactionForm({ onAddTransaction }: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>('EXPENSE');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<CategoryType>('FOOD');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  const categories = type === 'INCOME' ? incomeCategories : expenseCategories;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!amount || !category) return;

    setSaving(true);
    try {
      const payload: CreateTransactionRequest = {
        type,
        category,
        amount: Number(amount),
        description: description.trim() || undefined,
      };

      await transactionApi.createTransaction(payload);
      setAmount('');
      setDescription('');
      setCategory(type === 'INCOME' ? 'OTHER' : 'FOOD');

      if (onAddTransaction) {
        await onAddTransaction();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-3xl bg-white border border-slate-200 px-6 py-5 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.35)]">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Add Transaction</h2>
          <p className="text-sm text-slate-500">Track income and expenses in one place.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Type</span>
            <select
              value={type}
              onChange={(event) => {
                const nextType = event.target.value as TransactionType;
                setType(nextType);
                setCategory(nextType === 'INCOME' ? 'OTHER' : 'FOOD');
              }}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            >
              <option value="INCOME">Income</option>
              <option value="EXPENSE">Expense</option>
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Amount</span>
            <input
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Category</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value as CategoryType)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {categoryLabels[cat]}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Description</span>
            <input
              type="text"
              placeholder="Optional description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Add Transaction'}
        </button>
      </form>
    </div>
  );
}
