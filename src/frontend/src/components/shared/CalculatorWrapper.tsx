import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import type { ReactNode } from "react";

interface CalculatorWrapperProps {
  title: string;
  description: string;
  icon: ReactNode;
  inputs: ReactNode;
  results: ReactNode;
  onReset: () => void;
  hasResults?: boolean;
}

export function CalculatorWrapper({
  title,
  description,
  icon,
  inputs,
  results,
  onReset,
  hasResults,
}: CalculatorWrapperProps) {
  return (
    <div className="card-glow rounded-2xl border border-border overflow-hidden">
      {/* Header */}
      <div className="flex items-start gap-3 p-5 border-b border-border">
        <div className="icon-tile w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-teal">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground text-base leading-tight">
            {title}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        </div>
        <Button
          data-ocid="calculator.secondary_button"
          variant="ghost"
          size="icon"
          onClick={onReset}
          className="shrink-0 h-8 w-8 text-muted-foreground hover:text-foreground"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </Button>
      </div>

      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
        {/* Inputs */}
        <div className="p-5 space-y-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Inputs
          </p>
          {inputs}
        </div>

        {/* Results */}
        <div className="p-5">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Results
          </p>
          {hasResults ? (
            <div className="space-y-2">{results}</div>
          ) : (
            <div className="flex flex-col items-center justify-center h-32 text-muted-foreground text-sm">
              <span className="text-2xl mb-2 opacity-30">⟶</span>
              Fill in the inputs to see results
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
