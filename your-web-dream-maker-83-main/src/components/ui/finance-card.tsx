import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface FinanceCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "income" | "expense" | "savings";
}

export function FinanceCard({ children, className, variant = "default" }: FinanceCardProps) {
  const variants = {
    default: "bg-card shadow-card",
    income: "bg-gradient-income shadow-income",
    expense: "bg-gradient-expense shadow-expense", 
    savings: "bg-gradient-income shadow-income"
  };

  return (
    <div className={cn(
      "rounded-xl p-6 animate-scale-in",
      variants[variant],
      className
    )}>
      {children}
    </div>
  );
}