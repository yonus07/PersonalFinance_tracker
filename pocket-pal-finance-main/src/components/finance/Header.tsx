import { Wallet } from 'lucide-react';

export const Header = () => {
  return (
    <header className="border-b border-border bg-card shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary">
              <Wallet className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">FinanceTracker</h1>
              <p className="text-sm text-muted-foreground">Track your money, grow your wealth</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};