import { useState } from "react";
import { FinanceCard } from "@/components/ui/finance-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function TransactionInput() {
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setIsProcessing(true);
    
    // Simulate AI processing
    setTimeout(() => {
      toast({
        title: "Transaction processed!",
        description: "Your transaction has been categorized and saved.",
      });
      setInput("");
      setIsProcessing(false);
    }, 1500);
  };

  const sampleInputs = [
    "Got paid $3500 salary today",
    "Coffee at Starbucks $6.50",
    "Grocery shopping at Whole Foods $120"
  ];

  return (
    <FinanceCard>
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-card-foreground">Smart Transaction Entry</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Describe your transaction in natural language - AI will parse and categorize it automatically
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., 'Bought Samsung Galaxy watch $250'"
            className="pr-12"
            disabled={isProcessing}
          />
          <Button
            type="submit"
            size="sm"
            className="absolute right-1 top-1 h-8 w-8 p-0"
            disabled={!input.trim() || isProcessing}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>

        {isProcessing && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            Processing with AI...
          </div>
        )}
      </form>

      <div className="mt-6">
        <p className="text-sm font-medium text-card-foreground mb-3">Try these examples:</p>
        <div className="flex flex-wrap gap-2">
          {sampleInputs.map((example, index) => (
            <Badge
              key={index}
              variant="outline"
              className="cursor-pointer hover:bg-primary/5 text-xs"
              onClick={() => setInput(example)}
            >
              {example}
            </Badge>
          ))}
        </div>
      </div>
    </FinanceCard>
  );
}