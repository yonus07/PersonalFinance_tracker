// Transaction types for the finance tracker

export type TransactionType = 'income' | 'expense';

export type Category = 'Food' | 'Travel' | 'Bills' | 'Shopping' | 'Salary' | 'Freelance' | 'Other';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: Category;
  description: string;
  date: string; // ISO date string
  createdAt: string; // ISO timestamp
}

export interface FinanceSummary {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}

export interface CategoryTotal {
  category: Category;
  total: number;
  percentage: number;
}

export interface MonthlyInsight {
  month: string;
  year: number;
  totalSpent: number;
  totalEarned: number;
  saved: boolean;
  savingsAmount: number;
  highestSpendingCategory: Category | null;
  highestSpendingAmount: number;
}