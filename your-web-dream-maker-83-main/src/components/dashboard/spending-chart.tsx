import { FinanceCard } from "@/components/ui/finance-card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const data = [
  { name: "Electronics", value: 250, color: "hsl(var(--chart-1))" },
  { name: "Food", value: 120.5, color: "hsl(var(--chart-2))" },
  { name: "Entertainment", value: 85, color: "hsl(var(--chart-3))" },
  { name: "Transportation", value: 65, color: "hsl(var(--chart-4))" },
  { name: "Other", value: 62.99, color: "hsl(var(--chart-5))" }
];

export function SpendingChart() {
  return (
    <FinanceCard>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-card-foreground">Spending Categories</h3>
        <p className="text-sm text-muted-foreground">Your spending breakdown for August 2024</p>
      </div>
      
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => [`$${value}`, 'Amount']}
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px'
              }}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value, entry) => (
                <span style={{ color: entry.color }}>{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </FinanceCard>
  );
}