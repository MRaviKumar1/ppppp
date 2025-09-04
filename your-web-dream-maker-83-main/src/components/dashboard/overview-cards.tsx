import { FinanceCard } from "@/components/ui/finance-card";
import { ArrowUpRight, ArrowDownRight, PiggyBank } from "lucide-react";

export function OverviewCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <FinanceCard variant="income">
        <div className="flex items-center justify-between text-income-foreground">
          <div>
            <p className="text-sm font-medium opacity-90">Total Income</p>
            <p className="text-3xl font-bold">$3,700.00</p>
            <div className="flex items-center mt-2 text-sm">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              <span>+12% from last month</span>
            </div>
          </div>
          <div className="p-3 bg-white/20 rounded-lg">
            <ArrowUpRight className="w-6 h-6" />
          </div>
        </div>
      </FinanceCard>

      <FinanceCard variant="expense">
        <div className="flex items-center justify-between text-expense-foreground">
          <div>
            <p className="text-sm font-medium opacity-90">Total Expenses</p>
            <p className="text-3xl font-bold">$583.49</p>
            <div className="flex items-center mt-2 text-sm">
              <ArrowDownRight className="w-4 h-4 mr-1" />
              <span>-8% from last month</span>
            </div>
          </div>
          <div className="p-3 bg-white/20 rounded-lg">
            <ArrowDownRight className="w-6 h-6" />
          </div>
        </div>
      </FinanceCard>

      <FinanceCard variant="savings">
        <div className="flex items-center justify-between text-savings-foreground">
          <div>
            <p className="text-sm font-medium opacity-90">Net Savings</p>
            <p className="text-3xl font-bold">$3,116.51</p>
            <div className="flex items-center mt-2 text-sm">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              <span>Great progress!</span>
            </div>
          </div>
          <div className="p-3 bg-white/20 rounded-lg">
            <PiggyBank className="w-6 h-6" />
          </div>
        </div>
      </FinanceCard>
    </div>
  );
}