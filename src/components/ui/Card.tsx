import React from 'react'

interface CardProps {
  title: string;
  amount: number;
  type: 'income' | 'expense'
  icon: React.ReactNode;
}
const Card = ({ title, amount, type, icon }: CardProps) => {
  // For balance cards, color based on amount value
  // For income/expense cards, use the existing type-based logic
  const isBalanceCard = title.toLowerCase().includes('balance');
  const amountColor = isBalanceCard 
    ? (amount < 0 ? 'text-rose-500' : 'text-emerald-500')
    : (type === 'income' ? 'text-emerald-500' : 'text-rose-500');
  
  const displayAmount = isBalanceCard 
    ? `$${Math.abs(amount)}`  // Balance shows absolute value, sign is implicit in color
    : (type === 'income' ? `+ $${amount}` : `- $${amount}`);

  return (
    <div className='rounded-3xl bg-white border border-slate-200 px-6 py-5 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.35)]'>
      <div className='flex items-center justify-between'>
        <h3 className='text-sm font-semibold text-slate-900'>{title}</h3>
        <span className='text-slate-400'>{icon}</span>
      </div>
      <p className={`mt-5 text-3xl font-bold ${amountColor}`}>
        {displayAmount}
      </p>
    </div>
  )
}

export default Card