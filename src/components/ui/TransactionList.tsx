import { ArrowDownIcon, ArrowUpIcon, TrashIcon } from "lucide-react";
import { useState } from "react";
import type { Transaction } from "../../types/transaction";

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction?: (id: string) => void;
}

const categoryLabels: Record<string, string> = {
  FOOD: "Food",
  TRANSPORT: "Transport",
  BILLS: "Bills",
  ENTERTAINMENT: "Entertainment",
  HEALTH: "Health",
  EDUCATION: "Education",
  SHOPPING: "Shopping",
  OTHER: "Other",
};

export default function TransactionList({
  transactions,
  onDeleteTransaction,
}: TransactionListProps) {
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");

  const filteredTransactions = transactions.filter((transaction) => {
    if (filter === "all") return true;
    if (filter === "income") return transaction.type === "INCOME";
    if (filter === "expense") return transaction.type === "EXPENSE";
    return true;
  });
  if (filteredTransactions.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-slate-200 px-6 py-5 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.35)]">
        <div className="flex gap-2 items-right justify-end mt-1">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 rounded-full text-sm font-medium transition ${
              filter === "all"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("income")}
            className={`px-3 py-1 rounded-full text-sm font-medium transition ${
              filter === "income"
                ? "bg-emerald-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Income
          </button>
          <button
            onClick={() => setFilter("expense")}
            className={`px-3 py-1 rounded-full text-sm font-medium transition ${
              filter === "expense"
                ? "bg-rose-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Expense
          </button>
        </div>
        <div className="text-center py-8">
          <p className="text-slate-500">No transactions yet</p>
          <p className="text-sm text-slate-400 mt-1">
            Add your first transaction above
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white border border-slate-200 px-6 py-5 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.35)]">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Transactions
          </h2>
          <p className="text-sm text-slate-500">
            Your latest income and expenses
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 rounded-full text-sm font-medium transition ${
              filter === "all"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("income")}
            className={`px-3 py-1 rounded-full text-sm font-medium transition ${
              filter === "income"
                ? "bg-emerald-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Income
          </button>
          <button
            onClick={() => setFilter("expense")}
            className={`px-3 py-1 rounded-full text-sm font-medium transition ${
              filter === "expense"
                ? "bg-rose-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Expense
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {filteredTransactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:bg-slate-100"
          >
            <div className="flex items-center gap-3">
              <div
                className={`rounded-full p-2 ${
                  transaction.type === "INCOME"
                    ? "bg-emerald-100 text-emerald-600"
                    : "bg-rose-100 text-rose-600"
                }`}
              >
                {transaction.type === "INCOME" ? (
                  <ArrowUpIcon className="h-4 w-4" />
                ) : (
                  <ArrowDownIcon className="h-4 w-4" />
                )}
              </div>

              <div>
                <p className="text-sm font-medium text-slate-900">
                  {categoryLabels[transaction.category] || transaction.category}
                </p>
                {transaction.description && (
                  <p className="text-xs text-slate-500">
                    {transaction.description}
                  </p>
                )}
                <p className="text-xs text-slate-400">
                  {new Date(transaction.date).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <p
                className={`text-sm font-semibold ${
                  transaction.type === "INCOME"
                    ? "text-emerald-600"
                    : "text-rose-600"
                }`}
              >
                {transaction.type === "INCOME" ? "+" : "-"}$
                {transaction.amount.toFixed(2)}
              </p>

              {onDeleteTransaction && (
                <button
                  onClick={() => onDeleteTransaction(transaction.id)}
                  className="rounded-full p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-600"
                  title="Delete transaction"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
