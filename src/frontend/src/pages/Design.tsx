import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeftRight } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

// ─── Conversion tables ───────────────────────────────────────────────────────

type UnitEntry = { label: string; toBase: number };

const UNITS: Record<string, UnitEntry[]> = {
  length: [
    { label: "m", toBase: 1 },
    { label: "cm", toBase: 0.01 },
    { label: "mm", toBase: 0.001 },
    { label: "km", toBase: 1000 },
    { label: "ft", toBase: 0.3048 },
    { label: "in", toBase: 0.0254 },
    { label: "yd", toBase: 0.9144 },
    { label: "mi", toBase: 1609.344 },
  ],
  area: [
    { label: "m\u00b2", toBase: 1 },
    { label: "cm\u00b2", toBase: 1e-4 },
    { label: "mm\u00b2", toBase: 1e-6 },
    { label: "km\u00b2", toBase: 1e6 },
    { label: "ft\u00b2", toBase: 0.092903 },
    { label: "in\u00b2", toBase: 6.4516e-4 },
    { label: "acre", toBase: 4046.86 },
    { label: "ha", toBase: 10000 },
  ],
  volume: [
    { label: "m\u00b3", toBase: 1 },
    { label: "cm\u00b3", toBase: 1e-6 },
    { label: "L", toBase: 0.001 },
    { label: "mL", toBase: 1e-6 },
    { label: "ft\u00b3", toBase: 0.0283168 },
    { label: "in\u00b3", toBase: 1.6387e-5 },
    { label: "gallon (US)", toBase: 0.00378541 },
    { label: "gallon (UK)", toBase: 0.00454609 },
  ],
  stress: [
    { label: "Pa", toBase: 1 },
    { label: "kPa", toBase: 1e3 },
    { label: "MPa", toBase: 1e6 },
    { label: "GPa", toBase: 1e9 },
    { label: "psi", toBase: 6894.76 },
    { label: "ksi", toBase: 6.89476e6 },
    { label: "bar", toBase: 1e5 },
    { label: "atm", toBase: 101325 },
  ],
};

function convert(
  value: number,
  fromUnit: string,
  toUnit: string,
  type: string,
): number {
  const units = UNITS[type];
  const from = units.find((u) => u.label === fromUnit);
  const to = units.find((u) => u.label === toUnit);
  if (!from || !to) return 0;
  return (value * from.toBase) / to.toBase;
}

function formatResult(n: number): string {
  if (n === 0) return "0";
  if (Math.abs(n) >= 0.0001 && Math.abs(n) < 1e10) {
    return Number.parseFloat(n.toPrecision(8)).toString();
  }
  return n.toExponential(4);
}

// ─── Single Converter Panel ───────────────────────────────────────────────────

interface ConverterPanelProps {
  type: string;
  label: string;
}

function ConverterPanel({ type, label }: ConverterPanelProps) {
  const units = UNITS[type];
  const [fromUnit, setFromUnit] = useState(units[0].label);
  const [toUnit, setToUnit] = useState(units[1].label);
  const [fromValue, setFromValue] = useState("");
  const [toValue, setToValue] = useState("");

  const fromInputId = `converter-${type}-from`;
  const toInputId = `converter-${type}-to`;

  const handleFromChange = (val: string) => {
    setFromValue(val);
    if (val === "" || Number.isNaN(Number(val))) {
      setToValue("");
      return;
    }
    setToValue(formatResult(convert(Number(val), fromUnit, toUnit, type)));
  };

  const handleToChange = (val: string) => {
    setToValue(val);
    if (val === "" || Number.isNaN(Number(val))) {
      setFromValue("");
      return;
    }
    setFromValue(formatResult(convert(Number(val), toUnit, fromUnit, type)));
  };

  const handleFromUnitChange = (unit: string) => {
    setFromUnit(unit);
    if (fromValue !== "" && !Number.isNaN(Number(fromValue))) {
      setToValue(formatResult(convert(Number(fromValue), unit, toUnit, type)));
    }
  };

  const handleToUnitChange = (unit: string) => {
    setToUnit(unit);
    if (fromValue !== "" && !Number.isNaN(Number(fromValue))) {
      setToValue(
        formatResult(convert(Number(fromValue), fromUnit, unit, type)),
      );
    }
  };

  const swap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    setFromValue(toValue);
    setToValue(fromValue);
  };

  return (
    <div className="card-glow rounded-xl border border-border p-5 space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <h3 className="font-semibold text-foreground">{label} Converter</h3>
        <span className="text-xs text-teal bg-teal/10 px-2 py-0.5 rounded-full border border-teal/20">
          Real-time
        </span>
      </div>

      <div className="space-y-3">
        {/* From */}
        <div className="flex gap-2">
          <div className="flex-1">
            <label
              htmlFor={fromInputId}
              className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1.5 block"
            >
              From
            </label>
            <input
              id={fromInputId}
              data-ocid={`converter.${type}.from.input`}
              type="number"
              value={fromValue}
              onChange={(e) => handleFromChange(e.target.value)}
              placeholder="Enter value"
              className="w-full h-9 px-3 rounded-lg bg-muted/50 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-teal focus:border-teal"
            />
          </div>
          <div className="w-32">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1.5">
              Unit
            </p>
            <Select value={fromUnit} onValueChange={handleFromUnitChange}>
              <SelectTrigger className="h-9 bg-muted/50 border-border text-foreground text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {units.map((u) => (
                  <SelectItem key={u.label} value={u.label} className="text-sm">
                    {u.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Swap */}
        <div className="flex justify-center">
          <button
            type="button"
            data-ocid={`converter.${type}.swap.button`}
            onClick={swap}
            aria-label="Swap units"
            className="h-8 w-8 rounded-full bg-muted/50 border border-border text-muted-foreground hover:text-teal hover:border-teal/40 flex items-center justify-center transition-colors"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* To */}
        <div className="flex gap-2">
          <div className="flex-1">
            <label
              htmlFor={toInputId}
              className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1.5 block"
            >
              To
            </label>
            <input
              id={toInputId}
              data-ocid={`converter.${type}.to.input`}
              type="number"
              value={toValue}
              onChange={(e) => handleToChange(e.target.value)}
              placeholder="Result"
              className="w-full h-9 px-3 rounded-lg bg-teal/10 border border-teal/20 text-teal font-medium text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-teal"
            />
          </div>
          <div className="w-32">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1.5">
              Unit
            </p>
            <Select value={toUnit} onValueChange={handleToUnitChange}>
              <SelectTrigger className="h-9 bg-muted/50 border-border text-foreground text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {units.map((u) => (
                  <SelectItem key={u.label} value={u.label} className="text-sm">
                    {u.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Design Page ──────────────────────────────────────────────────────────────

export function DesignPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-6 space-y-6"
    >
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          Design \u2014 Unit Converters
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Real-time bidirectional unit conversion for engineering quantities.
        </p>
      </div>

      <Tabs defaultValue="length">
        <TabsList className="bg-muted/40 border border-border h-9 p-0.5">
          {(["length", "area", "volume", "stress"] as const).map((t) => (
            <TabsTrigger
              key={t}
              value={t}
              data-ocid={`design.${t}.tab`}
              className="text-xs capitalize data-[state=active]:bg-teal/20 data-[state=active]:text-teal data-[state=active]:border data-[state=active]:border-teal/30"
            >
              {t}
            </TabsTrigger>
          ))}
        </TabsList>

        {(["length", "area", "volume", "stress"] as const).map((t) => (
          <TabsContent key={t} value={t} className="mt-4">
            <div className="max-w-lg">
              <ConverterPanel
                type={t}
                label={t.charAt(0).toUpperCase() + t.slice(1)}
              />
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </motion.div>
  );
}
