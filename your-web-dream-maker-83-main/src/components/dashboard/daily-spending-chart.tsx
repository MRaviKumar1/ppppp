import { FinanceCard } from "@/components/ui/finance-card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { date: "Aug 22", amount: 0 },
  { date: "Aug 24", amount: 2.5 },
  { date: "Aug 26", amount: 1.8 },
  { date: "Aug 28", amount: 3.2 },
  { date: "Aug 30", amount: 2.1 }
];

export function DailySpendingChart() {
  return (
    <FinanceCard>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-card-foreground">Daily Spending</h3>
        <p className="text-sm text-muted-foreground">Your daily spending trend</p>
      </div>
      
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="date" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <Tooltip 
              formatter={(value) => [`$${value}`, 'Spent']}
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="amount" 
              stroke="hsl(var(--primary))" 
              strokeWidth={3}
              dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </FinanceCard>
  );
}