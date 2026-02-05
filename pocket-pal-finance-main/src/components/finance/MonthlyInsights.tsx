import { TrendingUp, TrendingDown, PiggyBank, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MonthlyInsight } from '@/types/finance';

interface MonthlyInsightsProps {
  insights: MonthlyInsight;
}

// Format currency
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(Math.abs(amount));
};

export const MonthlyInsights = ({ insights }: MonthlyInsightsProps) => {
  const hasActivity = insights.totalSpent > 0 || insights.totalEarned > 0;

  return (
    <Card className="shadow-card animate-slide-up">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <PiggyBank className="h-5 w-5 text-primary" />
          {insights.month} {insights.year} Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!hasActivity ? (
          <p className="text-muted-foreground text-center py-4">
            No transactions recorded this month yet.
          </p>
        ) : (
          <>
            {/* Total Spent This Month */}
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <TrendingDown className="h-5 w-5 text-expense mt-0.5" />
              <div>
                <p className="font-medium">Total Spent This Month</p>
                <p className="text-2xl font-bold text-expense">
                  {formatCurrency(insights.totalSpent)}
                </p>
              </div>
            </div>

            {/* Savings Status */}
            <div className={`flex items-start gap-3 p-3 rounded-lg ${
              insights.saved ? 'bg-income-muted' : 'bg-expense-muted'
            }`}>
              {insights.saved ? (
                <TrendingUp className="h-5 w-5 text-income mt-0.5" />
              ) : (
                <AlertCircle className="h-5 w-5 text-expense mt-0.5" />
              )}
              <div>
                <p className="font-medium">
                  {insights.saved ? "You're Saving Money! 🎉" : "You've Overspent ⚠️"}
                </p>
                <p className={`text-lg font-semibold ${
                  insights.saved ? 'text-income' : 'text-expense'
                }`}>
                  {insights.saved ? '+' : '-'}{formatCurrency(insights.savingsAmount)}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {insights.saved 
                    ? "Keep up the great work!"
                    : "Consider reducing expenses next month."
                  }
                </p>
              </div>
            </div>

            {/* Highest Spending Category */}
            {insights.highestSpendingCategory && (
              <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <div className="h-5 w-5 rounded-full bg-chart-3 mt-0.5" />
                <div>
                  <p className="font-medium">Highest Spending Category</p>
                  <p className="text-lg font-semibold">
                    {insights.highestSpendingCategory}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(insights.highestSpendingAmount)} spent
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};