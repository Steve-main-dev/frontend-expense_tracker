import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';
import TransactionForm from '../components/ui/TransactionForm.tsx';
import TransactionList from '../components/ui/TransactionList.tsx';
import Card from '../components/ui/Card';
import { useTransactions } from '../hooks/useTransactions.ts';
import { useAuth } from '../hooks/useAuth.ts';
import { authApi } from '../api/auth.ts';

const Dashboard = () => {
  const { transactions, balance, loading, error, fetchTransactions, fetchBalance } = useTransactions();
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchBalance();
    fetchTransactions();
  }, [fetchBalance, fetchTransactions]);

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
      // ignore logout API errors and clear local session anyway
    }

    logout();
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <header className="mb-8 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.35)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Expense Tracker</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">Expense & Income Tracker</h1>
          <p className="mt-2 text-sm text-slate-500">Track your finances with ease.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            Logout
          </button>
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-950 text-white shadow-lg">
            <Wallet className="h-6 w-6" />
          </div>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.85fr]">
        <div className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-3">
            <Card title="Total Income" amount={balance?.income ?? 0} type="income" icon={<ArrowUpRight className="h-5 w-5" />} />
            <Card title="Total Expenses" amount={balance?.expense ?? 0} type="expense" icon={<ArrowDownRight className="h-5 w-5" />} />
            <Card title="Balance" amount={balance?.balance ?? 0} type="income" icon={<Wallet className="h-5 w-5" />} />
          </div>

          <TransactionForm
            onAddTransaction={async () => {
              await fetchBalance();
              await fetchTransactions();
            }}
          />
        </div>

        <div className="space-y-6">
          {error ? (
            <div className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              {error}
            </div>
          ) : null}

          <TransactionList transactions={transactions} />

          {loading ? (
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              Loading transactions...
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
