import { Header } from "@/components/layout/header";
import { OverviewCards } from "@/components/dashboard/overview-cards";
import { SpendingChart } from "@/components/dashboard/spending-chart";
import { DailySpendingChart } from "@/components/dashboard/daily-spending-chart";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { TransactionInput } from "@/components/dashboard/transaction-input";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fade-in">
          <h2 className="text-3xl font-bold text-foreground mb-2">Dashboard</h2>
          <p className="text-muted-foreground">Get insights into your financial health</p>
        </div>

        <OverviewCards />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <SpendingChart />
          <DailySpendingChart />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <TransactionInput />
          <RecentTransactions />
        </div>
      </main>
    </div>
  );
};

export default Index;
