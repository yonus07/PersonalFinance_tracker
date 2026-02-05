import { useState } from 'react';
import { Header } from '@/components/finance/Header';
import { SummaryCards } from '@/components/finance/SummaryCards';
import { TransactionForm } from '@/components/finance/TransactionForm';
import { TransactionList } from '@/components/finance/TransactionList';
import { SpendingPieChart } from '@/components/finance/SpendingPieChart';
import { IncomeExpenseChart } from '@/components/finance/IncomeExpenseChart';
import { MonthlyInsights } from '@/components/finance/MonthlyInsights';
import { useTransactions } from '@/hooks/useTransactions';
import { Transaction } from '@/types/finance';

const Index = () => {
  const {
    transactions,
    isLoading,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getSummary,
    getCategoryTotals,
    getMonthlyInsights,
    getIncomeVsExpenses,
  } = useTransactions();

  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const handleSubmit = (transactionData: Omit<Transaction, 'id' | 'createdAt'>) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, transactionData);
      setEditingTransaction(null);
    } else {
      addTransaction(transactionData);
    }
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
  };

  const handleCancelEdit = () => {
    setEditingTransaction(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="mt-4 text-muted-foreground">Loading your finances...</p>
        </div>
      </div>
    );
  }

  const summary = getSummary();
  const categoryTotals = getCategoryTotals();
  const monthlyInsights = getMonthlyInsights();
  const incomeVsExpenses = getIncomeVsExpenses();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Title and Add Button */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
            <p className="text-muted-foreground">Track and manage your finances</p>
          </div>
          <TransactionForm
            onSubmit={handleSubmit}
            editingTransaction={editingTransaction}
            onCancelEdit={handleCancelEdit}
          />
        </div>

        {/* Summary Cards */}
        <section className="mb-8">
          <SummaryCards summary={summary} />
        </section>

        {/* Charts Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <SpendingPieChart categoryTotals={categoryTotals} />
          <IncomeExpenseChart data={incomeVsExpenses} />
        </section>

        {/* Monthly Insights and Transactions */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TransactionList
              transactions={transactions}
              onEdit={handleEdit}
              onDelete={deleteTransaction}
            />
          </div>
          <div>
            <MonthlyInsights insights={monthlyInsights} />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>Personal Finance Tracker • All data stored locally in your browser</p>
        </div>
      </footer>
      </div>
  );
};

export default Index;
