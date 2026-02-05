import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { FinanceSummary } from '@/types/finance';

interface SummaryCardsProps {
  summary: FinanceSummary;
}

// Format currency with proper formatting
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
};

export const SummaryCards = ({ summary }: SummaryCardsProps) => {
  const cards = [
    {
      title: 'Total Income',
      value: summary.totalIncome,
      icon: TrendingUp,
      colorClass: 'bg-income-muted',
      iconColor: 'text-income',
      valueColor: 'text-income',
    },
    {
      title: 'Total Expenses',
      value: summary.totalExpenses,
      icon: TrendingDown,
      colorClass: 'bg-expense-muted',
      iconColor: 'text-expense',
      valueColor: 'text-expense',
    },
    {
      title: 'Balance',
      value: summary.balance,
      icon: Wallet,
      colorClass: 'bg-accent',
      iconColor: 'text-primary',
      valueColor: summary.balance >= 0 ? 'text-income' : 'text-expense',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card, index) => (
        <Card 
          key={card.title}
          className="shadow-card hover:shadow-card-hover transition-shadow duration-300 animate-slide-up"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {card.title}
                </p>
                <p className={`text-2xl font-bold mt-1 ${card.valueColor}`}>
                  {formatCurrency(card.value)}
                </p>
              </div>
              <div className={`p-3 rounded-full ${card.colorClass}`}>
                <card.icon className={`h-6 w-6 ${card.iconColor}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};