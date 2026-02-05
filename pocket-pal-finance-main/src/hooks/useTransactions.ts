import { useState, useEffect, useCallback } from 'react';
import { Transaction, FinanceSummary, CategoryTotal, MonthlyInsight, Category } from '@/types/finance';

const STORAGE_KEY = 'finance-tracker-transactions';

// Generate unique ID
const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Load transactions from localStorage
const loadTransactions = (): Transaction[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

// Save transactions to localStorage
const saveTransactions = (transactions: Transaction[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
};

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load transactions on mount
  useEffect(() => {
    const loaded = loadTransactions();
    setTransactions(loaded);
    setIsLoading(false);
  }, []);

  // Save to localStorage whenever transactions change
  useEffect(() => {
    if (!isLoading) {
      saveTransactions(transactions);
    }
  }, [transactions, isLoading]);

  // Add a new transaction
  const addTransaction = useCallback((
    transaction: Omit<Transaction, 'id' | 'createdAt'>
  ): Transaction => {
    const newTransaction: Transaction = {
      ...transaction,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
    return newTransaction;
  }, []);

  // Update an existing transaction
  const updateTransaction = useCallback((
    id: string,
    updates: Partial<Omit<Transaction, 'id' | 'createdAt'>>
  ): void => {
    setTransactions(prev =>
      prev.map(t => (t.id === id ? { ...t, ...updates } : t))
    );
  }, []);

  // Delete a transaction
  const deleteTransaction = useCallback((id: string): void => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  // Calculate financial summary
  const getSummary = useCallback((): FinanceSummary => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    return {
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses,
    };
  }, [transactions]);

  // Get spending by category
  const getCategoryTotals = useCallback((): CategoryTotal[] => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);
    
    const categoryMap = new Map<Category, number>();
    expenses.forEach(t => {
      const current = categoryMap.get(t.category) || 0;
      categoryMap.set(t.category, current + t.amount);
    });

    return Array.from(categoryMap.entries())
      .map(([category, total]) => ({
        category,
        total,
        percentage: totalExpenses > 0 ? (total / totalExpenses) * 100 : 0,
      }))
      .sort((a, b) => b.total - a.total);
  }, [transactions]);

  // Get monthly insights
  const getMonthlyInsights = useCallback((): MonthlyInsight => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    const monthlyTransactions = transactions.filter(t => {
      const date = new Date(t.date);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });

    const totalEarned = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalSpent = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    // Get highest spending category this month
    const expensesByCategory = new Map<Category, number>();
    monthlyTransactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        const current = expensesByCategory.get(t.category) || 0;
        expensesByCategory.set(t.category, current + t.amount);
      });

    let highestSpendingCategory: Category | null = null;
    let highestSpendingAmount = 0;
    expensesByCategory.forEach((amount, category) => {
      if (amount > highestSpendingAmount) {
        highestSpendingAmount = amount;
        highestSpendingCategory = category;
      }
    });

    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    return {
      month: monthNames[currentMonth],
      year: currentYear,
      totalSpent,
      totalEarned,
      saved: totalEarned >= totalSpent,
      savingsAmount: totalEarned - totalSpent,
      highestSpendingCategory,
      highestSpendingAmount,
    };
  }, [transactions]);

  // Get income vs expenses data for chart
  const getIncomeVsExpenses = useCallback(() => {
    const now = new Date();
    const months: { month: string; income: number; expenses: number }[] = [];
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthTransactions = transactions.filter(t => {
        const tDate = new Date(t.date);
        return tDate.getMonth() === date.getMonth() && tDate.getFullYear() === date.getFullYear();
      });

      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      
      months.push({
        month: monthNames[date.getMonth()],
        income: monthTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
        expenses: monthTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),
      });
    }
    
    return months;
  }, [transactions]);

  return {
    transactions,
    isLoading,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getSummary,
    getCategoryTotals,
    getMonthlyInsights,
    getIncomeVsExpenses,
  };
};